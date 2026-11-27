package com.reddrop.reddrop.seed;

import com.reddrop.reddrop.config.RedDropProperties;
import com.reddrop.reddrop.entities.BloodStock;
import com.reddrop.reddrop.entities.CenterStaff;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.enums.PreferredLocale;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.repositories.BloodStockRepository;
import com.reddrop.reddrop.repositories.CenterStaffRepository;
import com.reddrop.reddrop.repositories.TransfusionCenterRepository;
import com.reddrop.reddrop.repositories.UserRepository;
import com.reddrop.reddrop.services.CenterService;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@RequiredArgsConstructor
@Component
public class DataSeeder implements ApplicationRunner {
    private static final String PASSWORD = "Test123456";
    private final RedDropProperties properties;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TransfusionCenterRepository centerRepository;
    private final CenterStaffRepository centerStaffRepository;
    private final BloodStockRepository bloodStockRepository;

    @Override
    @Transactional
    public void run(ApplicationArguments args){

        if (!properties.isSeedEnabled())
            return;
        if (userRepository.count() > 0)
            return;
        User admin = seedAdmin();
        List<TransfusionCenter> centers = seedCenters();
        List<User> staffs = seedStaffs(centers);
        printCredentials(admin,staffs,null);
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
                {"youssef@reddrop.ma", "Youssef Benali","Rabat"},
                {"khadija@reddrop.ma", "Khadija Amrani","Marrakesh"},
                {"mehdi@reddrop.ma", "Mehdi Tazi","Agadir"},
                {"salma@reddrop.ma", "Salma Bennis","Settat"},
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
        return centerRepository.save(center);
    }

    private void printCredentials(User admin, List<User> staffs, List<User> donors){
        System.out.println("admin \nemail :" + admin.getEmail());
        System.out.println("Staffs");
        for (User staff : staffs){
            System.out.println("email :" + staff.getEmail());
        }
    }
}
