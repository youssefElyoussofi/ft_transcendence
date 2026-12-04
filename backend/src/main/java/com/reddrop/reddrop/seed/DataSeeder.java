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
    private static final String PASSWORD = "Test123456";
    private static final ZoneId zoneId = ZoneId.of("Africa/Casablanca");

    private final RedDropProperties properties;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TransfusionCenterRepository centerRepository;
    private final CenterStaffRepository centerStaffRepository;
    private final BloodStockRepository bloodStockRepository;
    private final GamificationBadgeRepository badgeRepository;

    private final SeedAppointments seedAppointments;
    private final SeedSlots seedSlots;
    private final SeedCenters seedCenters;

    @Override
    @Transactional
    public void run(ApplicationArguments args){

        if (!properties.isSeedEnabled())
            return;
        if (userRepository.count() > 0)
            return;
        User admin = seedAdmin();
        List<User> donors = seedDonors();
        List<GamificationBadge> badges = seedBadges();
        List<TransfusionCenter> centers = seedCenters.seed();
        List<User> staffs = seedStaffs(centers);

        List<Slot> slotsCenter01 = seedSlots.seed(centers.getFirst(),2,true,true,4);
        List<Slot> slotsCenter02 = seedSlots.seed(centers.get(1),3,true,false,6);
        List<Slot> slotsCenter03 = seedSlots.seed(centers.get(2),5,false,true,8);
        List<Slot> slotsCenter04 = seedSlots.seed(centers.get(3),10,true,true,3);


        int cancelCount = 0;
        int donorIndex = 0;
        for(Slot slot : slotsCenter01){
            if (cancelCount < 3){
                seedAppointments.seedCanceled(slot,donors.get(cancelCount));
                cancelCount++;
                continue;
            }
            if (donorIndex >= 4)
                break;
            User donor = donors.get(donorIndex);
            if (donorIndex < 2)
                seedAppointments.seedValidation(slot,donor,badges);
            if (donorIndex >= 2)
                seedAppointments.seedPending(slot,donor);
            donorIndex++;
        }

        donorIndex = 4;
        for (Slot slot : slotsCenter02){
            if (donorIndex >= 8)
                break;
            User donor = donors.get(donorIndex);
            if (donorIndex == 7)
                seedAppointments.seedPending(slot,donor);
            else
                seedAppointments.seedCanceled(slot,donors.get(donorIndex));
            donorIndex++;
        }

        donorIndex = 8;
        for (Slot slot : slotsCenter03){
            if (donorIndex >= 10)
                break;
            User donor = donors.get(donorIndex);
            seedAppointments.seedPending(slot,donor);
            donorIndex++;
        }

        printCredentials(admin,staffs,donors);
    }
    private List<GamificationBadge> seedBadges(){
        String[] names = {"First Drop","Regular Donor","Life Hero","RedDrop Champion"};
        String[] keys = {"firstdrop","regulardonor","lifehero","reddropchampion"};
        List<GamificationBadge> badgesList = new ArrayList<>();
        for (int i = 0;i < names.length;i++){
            GamificationBadge badge = new GamificationBadge();
            badge.setDisplayName(names[i]);
            badge.setRequiredDonations(i == 3 ? 5 : i + 1);
            badge.setImageKey(keys[i]);
            badgesList.add(badge);
        }
        badgeRepository.saveAll(badgesList);
        System.out.println("------------------created badges-----------------");
        for (GamificationBadge badge : badgesList){
            System.out.println("Badge Name : " + badge.getDisplayName() + " required Donations count : " + badge.getRequiredDonations());
        }
        return badgesList;
    }

    private User seedAdmin(){
        User admin = user("admin@reddrop.ma","Amina El Fassi",SystemRole.SYSTEM_ADMIN, "Rabat",
                "+212606007553",LocalDate.of(1990,2,20),"fr");
        return userRepository.save(admin);
    }

    private List<User> seedStaffs(List<TransfusionCenter> centers){
        String[][] people = {
                {"staff.01@reddrop.ma", "Youssef Staff 01","Rabat"},
                {"staff.02@reddrop.ma", "Khadija Staff 02","Marrakesh"},
                {"staff.03@reddrop.ma", "Mehdi Staff 03","Agadir"},
                {"staff.04@reddrop.ma", "Salma Staff 04","Fes"},
        };
        List<User> staffs = new ArrayList<>();
        for (int i = 0; i < 4;i++){
            User user = userRepository.save(user(people[i][0],people[i][1],SystemRole.CENTER_STAFF,people[i][2], "0606007553"
                    ,LocalDate.of(2000,1,22).plusDays((i + 1) * 10).plusYears(i),"fr"));
            CenterStaff membership = new CenterStaff();
            membership.setUser(user);
            membership.setCenter(centers.get(i));
            centerStaffRepository.save(membership);
            staffs.add(user);
        }
        return staffs;
    }

    private List<User> seedDonors(){
        String[][] people = {
                {"donor.01@reddrop.ma", "Omar 01", "Rabat","0620888999"},
                {"donor.02@reddrop.ma", "Fatima 02", "Rabat","0630888111"},
                {"donor.03@reddrop.ma", "Hamza 03", "Sale","0740888222"},
                {"donor.04@reddrop.ma", "Nadia 04", "Sale","0650888000"},
                {"donor.05@reddrop.ma", "Rachid 05", "Casablanca","0670888555"},
                {"donor.06@reddrop.ma", "Imane 06", "Casablanca","0680888444"},
                {"donor.07@reddrop.ma", "Karim 07", "Casablanca","0690888000"},
                {"donor.08@reddrop.ma", "Sanaa 08", "Fes","0799888121"},
                {"donor.09@reddrop.ma", "Hicham 09", "Agadir","0766888545"},
                {"donor.10@reddrop.ma", "Hassan 10", "Safe","0700888787"},
                {"donor.11@reddrop.ma", "Rania 11", "Rabat","0700118281"},
        };
        List<User> donorsList = new ArrayList<>();
        for (int i = 0;i < people.length;i++){
            User donor = user(people[i][0],people[i][1],SystemRole.DONOR_USER,people[i][2],people[i][3],
                    LocalDate.of(1995,2,13).plusYears(i == 10 ? 15 : i).plusDays(i),i % 2 == 0 ?"en":"fr");
            donorsList.add(donor);
        }
        return userRepository.saveAll(donorsList);
    }


    private User user(String email, String name, SystemRole role, String city, String phoneNumber,
                      LocalDate birth, String locale ){
        User user = new User();
        user.setEmail(email);
        user.setName(name);
        user.setPassword(passwordEncoder.encode(PASSWORD));
        user.setRole(role);
        user.setCity(city);
        user.setPhoneNumber(phoneNumber);
        user.setDateOfBirth(birth);
        user.setPreferredLocale(PreferredLocale.fromCode(locale));
        return user;
    }

    private void printCredentials(User admin, List<User> staffs, List<User> donors){
        System.out.println("----------------Users Credentials-------------------");
        System.out.println("admin \nemail : " + admin.getEmail());
        System.out.println("Staffs emails : ");
        for (User staff : staffs){
            System.out.println(staff.getEmail());
        }
        System.out.println("donors emails : ");
        for (User donor : donors){
            System.out.println(donor.getEmail());
        }
        System.out.println("all use same password : " + PASSWORD);
        System.out.println("-----------------------------------------------------");
    }
}
