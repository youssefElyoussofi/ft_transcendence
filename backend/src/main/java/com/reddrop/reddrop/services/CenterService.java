package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.center.CenterRequest;
import com.reddrop.reddrop.dtos.center.CenterResponse;
import com.reddrop.reddrop.entities.BloodStock;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.repositories.BloodStockRepository;
import com.reddrop.reddrop.repositories.TransfusionCenterRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;

@Service
@AllArgsConstructor
@Transactional(readOnly = true)
public class CenterService {
    private final TransfusionCenterRepository transfusionCenterRepository;
    private final BloodStockRepository bloodStockRepository;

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
}
