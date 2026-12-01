package com.reddrop.reddrop.seed;

import com.reddrop.reddrop.entities.BloodStock;
import com.reddrop.reddrop.entities.CenterStaff;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.repositories.BloodStockRepository;
import com.reddrop.reddrop.repositories.TransfusionCenterRepository;
import com.reddrop.reddrop.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class SeedCenters {
    private final TransfusionCenterRepository centerRepository;
    private final BloodStockRepository bloodStockRepository;

    public List<TransfusionCenter> seed(){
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

    private TransfusionCenter center(String name, String cityLocation, String address, String phoneNumber){
        TransfusionCenter center = new TransfusionCenter();
        center.setCenterName(name);
        center.setPhoneNumber(phoneNumber);
        center.setCenterCityLocation(cityLocation);
        center.setPhysicalAddress(address);
        center.setOpeningHours("Mon-Fri 08:00-16:00");
        return centerRepository.save(center);
    }
}
