package com.reddrop.reddrop.seed;

import com.reddrop.reddrop.config.RedDropProperties;
import com.reddrop.reddrop.entities.*;
import com.reddrop.reddrop.enums.AppointmentStatus;
import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.enums.PreferredLocale;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.repositories.*;
import com.reddrop.reddrop.services.BadgeService;
import com.reddrop.reddrop.services.SlotService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.*;
import java.util.ArrayList;
import java.util.List;

@RequiredArgsConstructor
@Component
public class DataSeeder implements ApplicationRunner {
    private static final ZoneId zoneId = ZoneId.of("Africa/Casablanca");

    private final RedDropProperties properties;
    private final UserRepository userRepository;
    private final GamificationBadgeRepository badgeRepository;
    private final SeedAppointments seedAppointments;
    private final SeedSlots seedSlots;
    private final SeedCenters seedCenters;
    private final SeedUsers seedUsers;

    @Override
    @Transactional
    public void run(ApplicationArguments args){

        if (!properties.isSeedEnabled())
            return;
        if (userRepository.count() > 0)
            return;
        User admin = seedUsers.seedAdmin();
        List<User> donors = seedUsers.seedDonors();
        List<GamificationBadge> badges = seedBadges();
        List<TransfusionCenter> centers = seedCenters.seed();
        List<User> staffs = seedUsers.seedStaffs(centers);

        LocalDate now = LocalDate.now(zoneId);
        List<Slot> past = seedSlots.seed(centers.getFirst(),now.minusMonths(3).minusDays(10),1,false,4);
        seedAppointments.seed(past,donors,badges,0,2,0);

        List<Slot> slotsCenter01 = seedSlots.seed(centers.get(0),now,5,false,4);
        List<Slot> slotsCenter02 = seedSlots.seed(centers.get(1),now,4,false,6);
        List<Slot> slotsCenter03 = seedSlots.seed(centers.get(2),now,3,true,8);
        seedSlots.seed(centers.get(3),now,3,true,2);


        seedAppointments.seed(slotsCenter01,donors.subList(2, 6),badges,2,1,3);
        seedAppointments.seed(slotsCenter02,donors.subList(6,10),badges,3,0,1);
        seedAppointments.seed(slotsCenter03,donors.subList(10, donors.size()),badges,4,0,2);

        printCredentials(admin,staffs,donors);
    }
    private List<GamificationBadge> seedBadges(){
        String[] names = {"First Drop","Regular Donor","Life Hero","RedDrop Champion"};
        List<GamificationBadge> badgesList = new ArrayList<>();
        for (int i = 0;i < names.length;i++){
            GamificationBadge badge = new GamificationBadge();
            badge.setDisplayName(names[i]);
            badge.setRequiredDonations(i == 3 ? 5 : i + 1);
            badge.setImageKey(names[i].replace(" ","").toLowerCase());
            badgesList.add(badge);
        }
        List<GamificationBadge> saved = badgeRepository.saveAll(badgesList);
        System.out.println("------------------created badges-----------------");
        for (GamificationBadge badge : saved){
            System.out.println("Badge Name : " + badge.getDisplayName() + " required Donations count : " + badge.getRequiredDonations());
        }
        return saved;
    }

    private void printCredentials(User admin, List<User> staffs, List<User> donors){
        System.out.println("----------------Users Credentials-------------------");
        System.out.println("admin:\n" + admin.getEmail());
        System.out.println("Staffs:");
        for (User staff : staffs){
            System.out.println(staff.getEmail());
        }
        System.out.println("donors:");
        for (User donor : donors){
            System.out.println(donor.getEmail());
        }
        System.out.println("all use same password : " + SeedUsers.PASSWORD);
        System.out.println("-----------------------------------------------------");
    }
}
