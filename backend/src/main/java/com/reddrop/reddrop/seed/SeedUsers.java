package com.reddrop.reddrop.seed;
import com.reddrop.reddrop.config.RedDropProperties;
import com.reddrop.reddrop.entities.CenterStaff;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.PreferredLocale;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.repositories.CenterStaffRepository;
import com.reddrop.reddrop.repositories.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class SeedUsers {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final CenterStaffRepository centerStaffRepository;
    private final RedDropProperties redDropProperties;


    @Transactional
    public User seedAdmin(){
        return user("admin@reddrop.ma","Amina El Nasi",SystemRole.SYSTEM_ADMIN, "Rabat",
                "+212606007553",LocalDate.of(1990,2,20),"fr");
    }

    @Transactional
    public List<User> seedStaffs(List<TransfusionCenter> centers){
        String[][] people = {
                {"staff.01@reddrop.ma", "Youssef Staff 01","Rabat"},
                {"staff.02@reddrop.ma", "Khadija Staff 02","Marrakesh"},
                {"staff.03@reddrop.ma", "Mehdi Staff 03","Agadir"},
                {"staff.04@reddrop.ma", "Salma Staff 04","Fes"},
        };
        List<User> staffs = new ArrayList<>(people.length);
        for (int i = 0; i < 4;i++){
            User user = user(people[i][0],people[i][1],SystemRole.CENTER_STAFF,people[i][2], "0606007553"
                    ,LocalDate.of(2000,1,22).plusDays((i + 1) * 10).plusYears(i),"fr");
            CenterStaff membership = new CenterStaff();
            membership.setUser(user);
            membership.setCenter(centers.get(i));
            centerStaffRepository.save(membership);
            staffs.add(user);
        }
        return staffs;
    }

    @Transactional
    public List<User> seedDonors(){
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
                {"donor.12@reddrop.ma", "Said 12", "Dakhla","0700118284"},
                {"donor.13@reddrop.ma", "Nabil 13", "Agadir","0700110003"},
                {"donor.14@reddrop.ma", "Abbas 14", "Marrakech","0700118001"},
        };
        List<User> donorsList = new ArrayList<>(people.length);
        for (int i = 0;i < people.length;i++){
            User donor = user(people[i][0],people[i][1], SystemRole.DONOR_USER,people[i][2],people[i][3],
                    LocalDate.of(1990,2,13).plusYears(i).plusDays(i),i % 2 == 0 ?"en":"fr");
            donorsList.add(donor);
        }
        user("donor.15@reddrop.ma","Achraf 15", SystemRole.DONOR_USER,"Rabat","0700118002",
                LocalDate.of(2010,4,22),"ar");
        return donorsList;
    }


    private User user(String email, String name, SystemRole role, String city, String phoneNumber,
                      LocalDate birth, String locale ){
        User user = new User();
        user.setEmail(email);
        user.setName(name);
        user.setPassword(passwordEncoder.encode(redDropProperties.getPassword()));
        user.setRole(role);
        user.setCity(city);
        user.setPhoneNumber(phoneNumber);
        user.setDateOfBirth(birth);
        user.setPreferredLocale(PreferredLocale.fromCode(locale));
        return userRepository.save(user);
    }
}
