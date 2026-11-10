package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.TransfusionCenter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TransfusionCenterRepository extends JpaRepository<TransfusionCenter, UUID> {
    List<TransfusionCenter> findAllByOrderByCenterNameAsc();

    @Query("SELECT COUNT(a) FROM Appointment a WHERE a.center.id = :centerId")
    long countAppointments(@Param("centerId") UUID centerId);

    @Query("SELECT DISTINCT c.centerCityLocation FROM TransfusionCenter c ORDER BY c.centerCityLocation")
    List<String> findDistinctCities();
}
