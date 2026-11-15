package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.analytic.Dashboard;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.repositories.AnalyticsRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.UUID;

@Service
@AllArgsConstructor
@Transactional(readOnly = true)
public class AnalyticsService {
    private final AnalyticsRepository analyticsRepository;
    private final CenterService centerService;

    public Dashboard dashboard(UUID actoId, SystemRole role, UUID centerId, Instant from, Instant to) {
        TransfusionCenter center = centerService.requireStaffOf(actoId, role, centerId);
        UUID id = center == null ? null : center.getId();
        if (to == null)
            to = Instant.now().plus(1, ChronoUnit.DAYS);
        if (from == null)
            from = to.minus(365, ChronoUnit.DAYS);
        System.out.println("Requested centerId: " + centerId);
        System.out.println("Resolved center: " + center);
        System.out.println("Resolved centerId: " + id);
        return new Dashboard(
                analyticsRepository.summary(id, from, to),
                analyticsRepository.donationsPerMonth(id, from, to),
                analyticsRepository.donationsByBloodType(id, from, to),
                analyticsRepository.appointmentBreakdown(id, from, to),
                analyticsRepository.stockLevel(id)
        );
    }
}
