package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.Slot;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Limit;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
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

    boolean existsByCenterIdAndStartsAt(UUID centerId,Instant startsAt);

    List<Slot> findByCenterIdAndStartsAtBetweenOrderByStartsAt(UUID centerId, Instant startsAt, Instant endsAt);

    Page<Slot> findByCenterIdAndStartsAtBetweenOrderByStartsAt(UUID centerId, Instant startsAt, Instant endsAt, Pageable page);

    List<Slot> findByCenterIdAndStartsAtGreaterThanEqualOrderByStartsAtAsc(UUID centerId, Instant currHour);
}
