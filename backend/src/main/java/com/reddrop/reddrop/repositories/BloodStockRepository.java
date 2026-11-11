package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.BloodStock;
import com.reddrop.reddrop.enums.BloodType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface BloodStockRepository extends JpaRepository<BloodStock, UUID> {
    List<BloodStock> findByCenterIdOrderByBloodTypeAsc(UUID centerId);
    Optional<BloodStock> findByCenterIdAndBloodType(UUID centerId, BloodType bloodType);
}
