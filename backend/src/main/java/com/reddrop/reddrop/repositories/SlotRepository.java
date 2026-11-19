package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.Slot;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Limit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

public interface SlotRepository extends JpaRepository<Slot,UUID> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Slot> findForUpdateById(UUID slotId);

    boolean existsByStartsAt(Instant startsAt);

    @Query("SELECT s FROM Slot s WHERE s.center.id = :centerId AND s.startsAt > :now ORDER BY s.startsAt ASC")
    List<Slot> getUpComingSlotsByCenterId(@Param("centerId") UUID centerId, @Param("now") Instant now);

    @Query("SELECT s FROM Slot s WHERE s.center.id = :centerId AND s.startsAt BETWEEN :start AND :end ORDER BY s.startsAt ASC")
    List<Slot> getSlotsBetween(@Param("centerId") UUID centerId, @Param("start") Instant start, @Param("end") Instant end);

    boolean existsByCenterIdAndStartsAt(UUID centerId,Instant startsAt);

    List<Slot> findByCenterIdAndStartsAtBetween(UUID centerId, Instant startsAt, Instant endsAt);

    @Query("SELECT s.startsAt FROM Slot s WHERE s.center.id = :centerId AND s.startsAt >= :start AND s.startsAt < :end")
    Set<Instant> findExistingStartTimes(UUID centerId,Instant start,Instant end);
}
