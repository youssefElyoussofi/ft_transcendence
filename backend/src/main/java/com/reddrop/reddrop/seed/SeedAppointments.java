package com.reddrop.reddrop.seed;

import com.reddrop.reddrop.entities.*;
import com.reddrop.reddrop.enums.AppointmentStatus;
import com.reddrop.reddrop.repositories.*;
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
    private final SlotRepository slotRepository;


    @Transactional
    public void seed(List<Slot> slots,List<User> donors,List<GamificationBadge> badges,int canceled,int validate,int pending){

        int i = 0;
        int donorIndex = 0;
        while (i < slots.size() && i < canceled && donorIndex < donors.size()){
            seedCanceled(slots.get(i), donors.get(donorIndex));
            i++;
            donorIndex++;
        }

        donorIndex = 0;
        while (i < slots.size() && donorIndex < donors.size()){
            if (validate > 0){
                seedValidation(slots.get(i), donors.get(donorIndex),badges);
                validate--;
            } else if (pending > 0){
                seedPending(slots.get(i),donors.get(donorIndex));
                pending--;
            }else
                break;
            i++;
            donorIndex++;
        }
    }

    private void seedValidation(Slot slot, User donor, List<GamificationBadge> badges){


        List<CenterStaff> staffs = centerStaffRepository.findByCenterId(slot.getCenter().getId());
        if (staffs.isEmpty())
            return;
        Appointment appointment = validate(create(slot, donor), staffs.getLast().getUser());
        for (GamificationBadge badge : badges){
            if (badge.getRequiredDonations() == 1){
                UserBadge unlocked = new UserBadge();
                unlocked.setBadge(badge);
                unlocked.setUser(donor);
                unlocked.setUnlockedAt(slot.getStartsAt().atZone(zoneId).plusMinutes(40).toInstant());
                userBadgeRepository.save(unlocked);
                break;
            }
        }

        slot.setBookedCount(slot.getBookedCount() + 1);
        slotRepository.save(slot);
        appointment.setAppointmentStatus(AppointmentStatus.COMPLETED_AND_VALIDATED);
        appointmentRepository.save(appointment);
    }


    private void seedCanceled(Slot slot, User donor){
        Appointment appointment = create(slot,donor);
        appointment.setAppointmentStatus(AppointmentStatus.CANCELLED_BY_DONOR);
        appointmentRepository.save(appointment);
    }


    private void seedPending(Slot slot, User donor){
        Appointment appointment = create(slot,donor);
        appointment.setAppointmentStatus(AppointmentStatus.PENDING_WAITING_FOR_DONOR);
        slot.setBookedCount(slot.getBookedCount() + 1);
        slotRepository.save(slot);
        appointmentRepository.save(appointment);
    }


    private Appointment create(Slot slot,User donor){
        Appointment appointment = new Appointment();
        appointment.setUser(donor);
        appointment.setCenter(slot.getCenter());
        appointment.setSlot(slot);
        appointment.setScheduledAt(slot.getStartsAt());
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
