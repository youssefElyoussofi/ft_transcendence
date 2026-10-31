package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.CenterStaff;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface CenterStaffRepository extends JpaRepository<CenterStaff, UUID> {
    Optional<CenterStaff> findByUserId(UUID userId);
    List<CenterStaff> findByCenterId(UUID centerId);
}
