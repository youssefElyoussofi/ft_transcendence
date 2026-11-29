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
    private final SlotRepository slotRepository;
    private final GamificationBadgeRepository badgeRepository;
    private final SeedAppointments seedAppointments;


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
        List<TransfusionCenter> centers = seedCenters();
        List<User> staffs = seedStaffs(centers);
        List<Slot> slots = seedSlots(centers);
        seedAppointments.seed(slots,donors,badges);
        printCredentials(admin,staffs,donors);
    }
    private List<GamificationBadge> seedBadges(){
        String[] names = {"First Drop","Regular Donor","Life Hero","RedDrop Champion"};
        String[] keys = {"level01","level02","level03","level04"};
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
                "+212606007553",LocalDate.of(1990,2,20),"fr",BloodType.A_NEG);
        return userRepository.save(admin);
    }

    private List<TransfusionCenter> seedCenters(){
        List<TransfusionCenter> centers = List.of(
                center("Centre Transfusion 01", "Rabat", "Avenue France, Agdal", "+21250500080"),
                center("Centre Transfusion 02", "Casablanca", "Avenue Mohammed V, Maarif", "+21250500090"),
                center("Centre Transfusion 03", "Fes", "Avenue label vie, Massira", "+21250500077"),
                center("Centre Transfusion 04", "Agadir", "Avenue Hassan II, Talborjet", "+21250500065"));
        List<BloodType> types = List.of(BloodType.A_NEG,BloodType.A_POS,BloodType.O_NEG,BloodType.AB_POS);
        for (int i = 0; i < 4 ;i++){
            BloodStock stock = new BloodStock();
            stock.setCenter(centers.get(i));
            stock.setBloodType(types.get(i));
            stock.setQuantity(i == 0 ? 3: i * 2);
            stock.setCenter(centers.get(i));
            bloodStockRepository.save(stock);
        }
        centerRepository.saveAll(centers);
        return centers;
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
                    ,LocalDate.of(2000,1,22).plusDays((i + 1) * 10).plusYears(i),"fr",BloodType.B_NEG));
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
                {"donor.01@reddrop.ma", "Omar Donor 01", "Rabat","0620888999"},
                {"donor.02@reddrop.ma", "Fatima Donor 02", "Rabat","0620888111"},
                {"donor.03@reddrop.ma", "Hamza Donor 03", "Sale","0620888222"},
                {"donor.04@reddrop.ma", "Nadia Donor 04", "Sale","0620888000"},
                {"donor.05@reddrop.ma", "Rachid Donor 05", "Casablanca","0620888555"},
                {"donor.06@reddrop.ma", "Imane Donor 06", "Casablanca","0620888444"},
                {"donor.07@reddrop.ma", "Karim Donor 07", "Casablanca","0620888000"},
                {"donor.08@reddrop.ma", "Sanaa Donor 08", "Fes","0620888333"},
        };
        List<BloodType> types = List.of(BloodType.A_NEG,BloodType.A_POS,BloodType.O_NEG,BloodType.AB_POS,BloodType.O_POS,
                BloodType.A_NEG,BloodType.B_NEG,BloodType.B_POS);
        List<User> donorsList = new ArrayList<>();
        for (int i = 0;i < 8;i++){
            User donor = user(people[i][0],people[i][1],SystemRole.DONOR_USER,people[i][2],people[i][3],
                    LocalDate.of(2000,2,13).plusYears(i).plusDays(i * 2),i % 2 == 0 ?"en":"fr",types.get(i));
            donorsList.add(donor);
        }
        return userRepository.saveAll(donorsList);
    }

    List<Slot> seedSlots(List<TransfusionCenter> centers){
        List<Slot> slots = new ArrayList<>();
        LocalDate date = LocalDate.now();

        for (int i = 0; i < 4; i++) {
            for (int j = 0; j < 4; j++) {
                Slot slot = new Slot();
                int day = i == 0 ? 10 : i + 1;
                LocalTime hour = LocalTime.of(i < 2 ? (8 + j) : (14 + j),0);
                slot.setStartsAt(LocalDateTime.of(i == 0 ? date.minusDays(day) : date.plusDays(day), hour).atZone(zoneId).toInstant());
                slot.setEndsAt(LocalDateTime.of(i == 0 ? date.minusDays(day) : date.plusDays(day), hour.plusHours( 1)).atZone(zoneId).toInstant());
                slot.setCapacity(i == 0 ? 4: 2);
                slot.setCenter(centers.get(i));
                slots.add(slot);
            }
        }
        return slotRepository.saveAll(slots);
    }



    private User user(String email, String name, SystemRole role, String city, String phoneNumber,
                      LocalDate birth, String locale, BloodType bloodType){
        User user = new User();
        user.setEmail(email);
        user.setName(name);
        user.setPassword(passwordEncoder.encode(PASSWORD));
        user.setRole(role);
        user.setCity(city);
        user.setPhoneNumber(phoneNumber);
        user.setDateOfBirth(birth);
        user.setPreferredLocale(PreferredLocale.fromCode(locale));
        user.setBloodType(bloodType);
        return user;
    }

    private TransfusionCenter center(String name,String cityLocation,String address,String phoneNumber){
        TransfusionCenter center = new TransfusionCenter();
        center.setCenterName(name);
        center.setPhoneNumber(phoneNumber);
        center.setCenterCityLocation(cityLocation);
        center.setPhysicalAddress(address);
        center.setOpeningHours("Mon-Fri 08:00-16:00");
        return centerRepository.save(center);
    }

    private void printCredentials(User admin, List<User> staffs, List<User> donors){
        System.out.println("----------------Users Credentials-------------------");
        System.out.println("admin \nemail : " + admin.getEmail());
        System.out.println("Staffs emails");
        for (User staff : staffs){
            System.out.println(staff.getEmail());
        }
        System.out.println("donors emails");
        for (User donor : donors){
            System.out.println(donor.getEmail());
        }
        System.out.println("all use same password " + PASSWORD);
        System.out.println("-----------------------------------------------------");
    }
}
