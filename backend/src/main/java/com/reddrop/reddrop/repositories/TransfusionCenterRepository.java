package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.TransfusionCenter;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface TransfusionCenterRepository extends JpaRepository<TransfusionCenter, UUID> {
    List<TransfusionCenter> findAllByOrderByCenterNameAsc();
}
