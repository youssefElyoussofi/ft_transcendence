package com.reddrop.reddrop.seed;

import com.reddrop.reddrop.entities.*;
import com.reddrop.reddrop.enums.AppointmentStatus;
import com.reddrop.reddrop.repositories.AppointmentRepository;
import com.reddrop.reddrop.repositories.CenterStaffRepository;
import com.reddrop.reddrop.repositories.UserBadgeRepository;
import com.reddrop.reddrop.repositories.UserRepository;
import com.reddrop.reddrop.services.BadgeService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;

@RequiredArgsConstructor
@Component
public class SeedAppointments {
    private final UserRepository userRepository;
    private final AppointmentRepository appointmentRepository;
    private final CenterStaffRepository centerStaffRepository;
    private final UserBadgeRepository userBadgeRepository;
    private static final ZoneId zoneId = ZoneId.of("Africa/Casablanca");

    @Transactional
    public void seed(List<Slot> slots, List<User> donors, List<GamificationBadge> badges){
        List<Appointment> appointmentList = new ArrayList<>();
        Appointment appointment;
        Instant now = Instant.now();


        int donorIndex = 0;
        int countCanceled = 0;
        for (Slot slot : slots){
            if (donorIndex > 10)
                break;
            User donor = donors.get(donorIndex);
            if (countCanceled < 5 && slot.getStartsAt().isAfter(now)){
                appointment = create(slot,donor);
                appointment.setAppointmentStatus(AppointmentStatus.CANCELLED_BY_DONOR);
                appointmentList.add(appointment);
                countCanceled++;
                donorIndex++;
            }
        }


        int validateCount = 0;
        donorIndex = 0;
        for (Slot slot : slots){
            if (donorIndex > 5)
                break;
            User donor = donors.get(donorIndex);
            if (validateCount < 5 && slot.getStartsAt().isBefore(now.atZone(zoneId).minusHours(1).toInstant())) {
                List<CenterStaff> staffs = centerStaffRepository.findByCenterId(slot.getCenter().getId());
                if (staffs.isEmpty())
                    continue;
                appointment = validate(create(slot, donor), staffs.getLast().getUser());
                appointmentList.add(appointment);
                for (GamificationBadge badge : badges){
                    if (badge.getRequiredDonations() == 1){
                        UserBadge unlocked = new UserBadge();
                        unlocked.setBadge(badge);
                        unlocked.setUser(donor);
                        unlocked.setUnlockedAt(now);
                        userBadgeRepository.save(unlocked);
                        break;
                    }
                }
                validateCount++;
                donorIndex++;
            }
        }


        int countPending = 0;
        donorIndex = 5;
        for (Slot slot : slots){
            if (donorIndex > 10)
                break;
            User donor = donors.get(donorIndex);
            if (countPending < 5 && slot.getStartsAt().isAfter(now)){
                appointment = create(slot,donor);
                appointmentList.add(appointment);
                countPending++;
                donorIndex++;
            }
        }

        appointmentRepository.saveAll(appointmentList);
        System.out.println("------------------created appointments-----------------");
        for (Appointment saved : appointmentList){
            System.out.println("Date : " + saved.getScheduledAt() + " Status : " + saved.getAppointmentStatus() + " Donor : " + saved.getUser().getEmail());
        }
    }

    private Appointment create(Slot slot,User donor){
        Appointment appointment = new Appointment();
        appointment.setUser(donor);
        appointment.setCenter(slot.getCenter());
        appointment.setSlot(slot);
        appointment.setScheduledAt(slot.getStartsAt().atZone(zoneId).plusMinutes(30).toInstant());
        appointment.setAppointmentStatus(AppointmentStatus.PENDING_WAITING_FOR_DONOR);
        return appointment;
    }

    private Appointment validate(Appointment appointment,User validator){
        appointment.setAppointmentStatus(AppointmentStatus.COMPLETED_AND_VALIDATED);
        appointment.setValidatedByUser(validator);
        Instant validateAt = appointment.getScheduledAt().atZone(zoneId).plusHours(1).toInstant();
        appointment.setValidatedAt(validateAt);

        User donor = appointment.getUser();
        donor.setLastDonationDate(validateAt);
        donor.setNextEligibleDate(validateAt.atZone(zoneId).plusDays(90).toInstant());
        donor.setDonationsCount(donor.getDonationsCount() + 1);
        userRepository.save(donor);
        return appointment;
    }

}
