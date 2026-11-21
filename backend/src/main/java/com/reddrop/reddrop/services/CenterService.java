package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.center.*;
import com.reddrop.reddrop.entities.BloodStock;
import com.reddrop.reddrop.entities.CenterStaff;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.enums.NotificationCategory;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.ConflictException;
import com.reddrop.reddrop.exceptions.ForbiddenException;
import com.reddrop.reddrop.exceptions.NotFoundException;
import com.reddrop.reddrop.repositories.BloodStockRepository;
import com.reddrop.reddrop.repositories.CenterStaffRepository;
import com.reddrop.reddrop.repositories.TransfusionCenterRepository;
import com.reddrop.reddrop.utils.TextSearch;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
@Transactional(readOnly = true)
public class CenterService {
    private final TransfusionCenterRepository transfusionCenterRepository;
    private final BloodStockRepository bloodStockRepository;
    private final CenterStaffRepository centerStaffRepository;
    private final UserService userService;
    private final NotificationService notificationService;

    private String blankToNull(String v) {
        return (v == null || v.isBlank()) ? null : v.trim();
    }

    private void apply(TransfusionCenter center, CenterRequest request) {
        center.setCenterName(request.centerName().trim());
        center.setCenterCityLocation(request.centerCityLocation().trim());
        center.setPhysicalAddress(request.physicalAddress().trim());
        center.setPhoneNumber(blankToNull(request.phoneNumber()));
        center.setOpeningHours(blankToNull(request.openingHours()));
    }

    private void createEmptyStock(TransfusionCenter center) {
        List<BloodStock> rows = Arrays.stream(BloodType.values())
                .map(type -> {
                    BloodStock bloodStock = new BloodStock();

                    bloodStock.setBloodType(type);
                    bloodStock.setCenter(center);
                    bloodStock.setQuantity(0);

                    return bloodStock;
                }).toList();
        bloodStockRepository.saveAll(rows);
    }

    @Transactional
    public CenterResponse create(CenterRequest request) {
        TransfusionCenter center = new TransfusionCenter();

        apply(center, request);
        TransfusionCenter saved = transfusionCenterRepository.save(center);
        createEmptyStock(saved);
        return CenterResponse.from(saved);
    }

    public List<CenterResponse> listAll() {
        List<TransfusionCenter> centers = transfusionCenterRepository.findAllByOrderByCenterNameAsc();
        return centers.stream()
                .map(CenterResponse::from)
                .toList();
    }

    public TransfusionCenter getEntity(UUID id) {
        return transfusionCenterRepository.findById(id).orElseThrow(() -> new NotFoundException("Center Not Found"));
    }

    public CenterResponse get(UUID id) {
        return CenterResponse.from(getEntity(id));
    }

    public List<BloodStockResponse> listStock(UUID id) {
        return bloodStockRepository.findByCenterIdOrderByBloodTypeAsc(id)
                .stream()
                .map( BloodStockResponse::from )
                .toList();
    }

    private void notifyStaff(List<CenterStaff> staffs, String centerName) {
        for (CenterStaff staff : staffs) {
            notificationService.notify(staff.getUser().getId(), NotificationCategory.CENTER_UPDATED, "notification.CENTER_UPDATED", centerName,"");
        }
    }

    @Transactional
    public CenterResponse update(UUID id, CenterRequest request) {
        TransfusionCenter center = getEntity(id);
        apply(center, request);
        TransfusionCenter saved = transfusionCenterRepository.save(center);
        List<CenterStaff> staffs = centerStaffRepository.findByCenterId(center.getId());
        notifyStaff(staffs, saved.getCenterName());
        return CenterResponse.from(saved);
    }

    @Transactional
    public void delete(UUID id) {
        TransfusionCenter center = getEntity(id);
        if (transfusionCenterRepository.countAppointments(id) > 0)
            throw new ConflictException("CENTER_HAS_HISTORY", "This center has appointment history and cannot be deleted");
        if (!centerStaffRepository.findByCenterId(id).isEmpty())
            throw new ConflictException("CENTER_HAS_STAFF", "Unassign the staff of this center before deleting it");
        transfusionCenterRepository.delete(center);
    }

    @Transactional
    public CenterStaffResponse assignStaff(UUID userId, UUID centerId) {
        User user = userService.getEntity(userId);
        TransfusionCenter transfusionCenter = getEntity(centerId);
        if (user.getRole() == SystemRole.SYSTEM_ADMIN)
            throw new ConflictException("CANNOT_ASSIGN_ADMIN", "An administrator already has access to every center");

        CenterStaff centerStaff = centerStaffRepository.findByUserId(userId).orElseGet(CenterStaff::new);
        if (user.getRole() != SystemRole.CENTER_STAFF)
            userService.changeRole(userId, SystemRole.CENTER_STAFF);
        centerStaff.setAssignedAt(Instant.now());
        centerStaff.setUser(user);
        centerStaff.setCenter(transfusionCenter);
        centerStaff = centerStaffRepository.save(centerStaff);

        notificationService.notify(user, NotificationCategory.STAFF_ASSIGNED, "notification.STAFF_ASSIGNED", transfusionCenter.getCenterName());

        return CenterStaffResponse.from(centerStaff);
    }

    @Transactional
    public void unassignStaff(UUID userId) {
        CenterStaff centerStaff = centerStaffRepository.findByUserId(userId).orElseThrow(() -> new NotFoundException("Staff membership", userId));
        centerStaffRepository.delete(centerStaff);

//        User user = userService.getEntity(userId);
//        if (user.getRole() == SystemRole.CENTER_STAFF)
        userService.changeRole(userId, SystemRole.DONOR_USER);
    }

     public TransfusionCenter requireStaffOf(UUID actorId, SystemRole actorRole,UUID centerId){
        if (actorRole == SystemRole.SYSTEM_ADMIN)
            return centerId == null ? null : getEntity(centerId);

        CenterStaff centerStaff = centerStaffRepository.findByUserId(actorId).orElseThrow(() ->
                new ForbiddenException("NOT_ASSIGNED_TO_CENTER", "You are not assigned to any center"));
        if (centerId != null && !centerId.equals(centerStaff.getCenter().getId()))
            throw new ForbiddenException("WRONG_CENTER", "You may only work with your own center");
        return centerStaff.getCenter();
     }

    public UUID findCenterIdOfStaff(UUID userId, SystemRole role) {
        if (role == SystemRole.SYSTEM_ADMIN)
            return null;
        CenterStaff centerStaff = centerStaffRepository.findByUserId(userId).orElseThrow(() ->
                new ForbiddenException("NOT_ASSIGNED_TO_CENTER", "You are not assigned to any center"));
        return centerStaff.getCenter().getId();
    }

    public UUID findCenterIdOfStaffOrNull(UUID userId, SystemRole role) {
        if (role == SystemRole.SYSTEM_ADMIN)
            return null;
        return centerStaffRepository.findByUserId(userId)
                .map(center -> center.getCenter().getId())
                .orElse(null);
    }

    public Optional<CenterResponse> findMyCenter(UUID userId, SystemRole role) {
        return Optional.ofNullable(findCenterIdOfStaffOrNull(userId, role)).map(this::get);
    }

     public List<CenterStaffResponse> listStaff(UUID userId, SystemRole userRole, UUID centerId) {
         requireStaffOf(userId, userRole, centerId);
         List<CenterStaff> centerStaffList = centerStaffRepository.findByCenterId(centerId);
         return centerStaffList.stream()
                 .map(CenterStaffResponse::from)
                 .toList();
     }

    public List<CenterResponse> findByCity(String city) {
        return listAll().stream()
                .filter(center -> TextSearch.contains(center.centerCityLocation(), city))
                .toList();
    }

    public List<String> listCities() {
        return transfusionCenterRepository.findDistinctCities();
    }

    @Transactional
    public BloodStockResponse updateStock(UUID userId, SystemRole role, UUID centerId, UpdateBloodStockRequest request) {
        TransfusionCenter center = requireStaffOf(userId, role, centerId);
        BloodStock bloodStock = bloodStockRepository.findByCenterIdAndBloodType(centerId, request.bloodType()).orElseGet(() -> {
            BloodStock b = new BloodStock();
            b.setCenter(center);
            b.setBloodType(request.bloodType());
            return b;
        });
        bloodStock.setQuantity(request.quantity());
        bloodStockRepository.save(bloodStock);
        return BloodStockResponse.from(bloodStock);
    }
}
