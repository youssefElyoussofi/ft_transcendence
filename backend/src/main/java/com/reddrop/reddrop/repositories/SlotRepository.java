package com.reddrop.reddrop.repositories;
import com.reddrop.reddrop.entities.Slot;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SlotRepository extends JpaRepository<Slot,UUID> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Slot> findForUpdateById(UUID slotId);

    List<Slot> findByCenterIdAndStartsAtBetweenOrderByStartsAt(UUID centerId, Instant startsAt, Instant endsAt);

    List<Slot> findByCenterIdAndStartsAtGreaterThanEqualOrderByStartsAtAsc(UUID centerId, Instant currHour);
}
