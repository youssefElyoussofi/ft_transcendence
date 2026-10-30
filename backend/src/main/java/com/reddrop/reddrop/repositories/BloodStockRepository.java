package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.BloodStock;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface BloodStockRepository extends JpaRepository<BloodStock, UUID> {

}
