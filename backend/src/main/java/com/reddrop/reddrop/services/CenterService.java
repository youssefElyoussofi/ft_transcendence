package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.center.BloodStockResponse;
import com.reddrop.reddrop.dtos.center.CenterRequest;
import com.reddrop.reddrop.dtos.center.CenterResponse;
import com.reddrop.reddrop.entities.BloodStock;
import com.reddrop.reddrop.entities.CenterStaff;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.enums.NotificationCategory;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.ConflictException;
import com.reddrop.reddrop.exceptions.NotFoundException;
import com.reddrop.reddrop.repositories.BloodStockRepository;
import com.reddrop.reddrop.repositories.CenterStaffRepository;
import com.reddrop.reddrop.repositories.TransfusionCenterRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Service
@AllArgsConstructor
@Transactional(readOnly = true)
public class CenterService {
    private final TransfusionCenterRepository transfusionCenterRepository;
    private final BloodStockRepository bloodStockRepository;
    private final CenterStaffRepository centerStaffRepository;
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
            notificationService.notify(staff.getUser(), NotificationCategory.CENTER_UPDATED, "notification.CENTER_UPDATED", centerName);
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

    public void assignStaff(UUID userId, UUID centerId) {

    }

    public void unassignStaff(UUID userId) {

    }

     public TransfusionCenter requireStaffOf(UUID actorId, SystemRole actorRole,UUID centerId){
        return null;
     }
}
