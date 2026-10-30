package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.Slot;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface SlotRepository extends JpaRepository<UUID, Slot> {
}
