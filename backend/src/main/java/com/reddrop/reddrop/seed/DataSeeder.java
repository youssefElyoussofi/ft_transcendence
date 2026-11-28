package com.reddrop.reddrop.seed;

import com.reddrop.reddrop.config.RedDropProperties;
import com.reddrop.reddrop.entities.*;
import com.reddrop.reddrop.enums.AppointmentStatus;
import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.enums.PreferredLocale;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.repositories.*;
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
    private final AppointmentRepository appointmentRepository;


    @Override
    @Transactional
    public void run(ApplicationArguments args){

        if (!properties.isSeedEnabled())
            return;
        if (userRepository.count() > 0)
            return;
        User admin = seedAdmin();
        List<User> donors = seedDonors();
        seedBadges();
        List<TransfusionCenter> centers = seedCenters();
        List<User> staffs = seedStaffs(centers);
        List<Slot> slots = seedSlots(centers);
        seedAppointments(slots,donors);
        printCredentials(admin,staffs,donors);
    }
    private void seedBadges(){
        String[] names = {"Silver","Bronze","Gold"};
        List<GamificationBadge> badgesList = new ArrayList<>();
        for (int i = 0;i < names.length;i++){
            GamificationBadge badge = new GamificationBadge();
            badge.setDisplayName(names[i]);
            badge.setRequiredDonations(i==0 ? 1 : i*i);
            badge.setImageKey(names[i].toLowerCase());
            badgesList.add(badge);
        }
        badgeRepository.saveAll(badgesList);
        System.out.println("------------------created badges-----------------");
        for (GamificationBadge badge : badgesList){
            System.out.println("Badge Name : " + badge.getDisplayName() + " required Donations count : " + badge.getRequiredDonations());
        }
        System.out.println("-------------------------------------------------");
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
        return centerRepository.saveAll(centers);
    }

    private List<User> seedStaffs(List<TransfusionCenter> centers){
        String[][] people = {
                {"staff.youssef@reddrop.ma", "Youssef Benali","Rabat"},
                {"staff.khadija@reddrop.ma", "Khadija Amrani","Marrakesh"},
                {"staff.mehdi@reddrop.ma", "Mehdi Tazi","Agadir"},
                {"staff.salma@reddrop.ma", "Salma Bennis","Settat"},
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
                {"donor1@reddrop.ma", "Omar Haddadi", "Rabat","0620888999"},
                {"donor2@reddrop.ma", "Fatima Zahra Idrissi", "Rabat","0620888111"},
                {"donor3@reddrop.ma", "Hamza Chraibi", "Sale","0620888222"},
                {"donor4@reddrop.ma", "Nadia Berrada", "Sale","0620888000"},
                {"donor5@reddrop.ma", "Rachid Alaoui", "Casablanca","0620888555"},
                {"donor6@reddrop.ma", "Imane Sefrioui", "Casablanca","0620888444"},
                {"donor7@reddrop.ma", "Karim Ouazzani", "Casablanca","0620888000"},
                {"donor8@reddrop.ma", "Sanaa Lahlou", "Fes","0620888333"},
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
                int day = i + 1;
                LocalTime hour = LocalTime.of(i < 2 ? (8 + j) : (14 + j),0);
                slot.setStartsAt(LocalDateTime.of(i < 2 ? date.minusDays(day) : date.plusDays(day), hour).atZone(zoneId).toInstant());
                slot.setEndsAt(LocalDateTime.of(i < 2 ? date.minusDays(day) : date.plusDays(day), hour.plusHours( 1)).atZone(zoneId).toInstant());
                slot.setCapacity(i < 2 ? 4: 2);
                slot.setCenter(centers.get(i));
                slots.add(slot);
            }
        }
        return slotRepository.saveAll(slots);
    }

    private void seedAppointments(List<Slot> slots,List<User> donors){
        int takenInPast = 0;
        int takenInFuture = 0;
        List<Appointment> appointmentList = new ArrayList<>();

        for (int i = 0;i < slots.size();i++){
                if (i >= donors.size())
                    break;

                Slot slot = slots.get(i);
                if (slot.getBookedCount() > 0)
                    continue;
                if (takenInPast >= 3 && slot.getStartsAt().isBefore(Instant.now()))
                    continue;
                Appointment appointment = new Appointment();
                appointment.setUser(donors.get(i));
                appointment.setCenter(slot.getCenter());
                appointment.setSlot(slot);
                appointment.setScheduledAt(slot.getStartsAt().atZone(zoneId).minusHours(1).minusDays(1).toInstant());
                appointment.setAppointmentStatus(AppointmentStatus.PENDING_WAITING_FOR_DONOR);
                if (slot.getStartsAt().isBefore(Instant.now()))
                    takenInPast++;
                else
                    takenInFuture++;
                appointmentList.add(appointment);

            if (takenInPast >= 3 && takenInFuture >= 3)
                break;
        }
        appointmentRepository.saveAll(appointmentList);
        System.out.println("------------------created appointments-----------------");
        for (Appointment appointment : appointmentList){
            System.out.println("Date : " + appointment.getScheduledAt() + " Status : " + appointment.getAppointmentStatus());
        }
        System.out.println("-------------------------------------------------");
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
