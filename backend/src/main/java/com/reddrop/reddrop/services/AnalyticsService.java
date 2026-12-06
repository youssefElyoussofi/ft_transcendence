package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.analytic.Dashboard;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.BadRequestException;
import com.reddrop.reddrop.repositories.AnalyticsRepository;
import lombok.AllArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Timestamp;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

@Service
@AllArgsConstructor
@Transactional(readOnly = true)
public class AnalyticsService {
    private final AnalyticsRepository analyticsRepository;
    private final CenterService centerService;
    private static final DateTimeFormatter FORMATER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm").withZone(ZoneId.of("Africa/Casablanca"));


    private record Window(Instant from, Instant to) {}

    private Window defaultWindow(Instant from, Instant to) {
        if (to == null)
            to = Instant.now().plus(1, ChronoUnit.DAYS);
        if (from == null)
            from = to.minus(365, ChronoUnit.DAYS);
        if (from.isAfter(to))
            throw new BadRequestException("DATE_RANGE_INVALID", "provided dates 'from' cannot be after 'to'");
        return new Window(from, to);
    }

    public Dashboard dashboard(UUID actorId, SystemRole role, UUID centerId, Instant from, Instant to) {
        TransfusionCenter center = centerService.requireStaffOf(actorId, role, centerId);
        UUID id = center == null ? null : center.getId();
        Window w = defaultWindow(from, to);
        return new Dashboard(
                analyticsRepository.summary(id, w.from(), w.to()),
                analyticsRepository.donationsPerMonth(id, w.from(), w.to()),
                analyticsRepository.donationsByBloodType(id, w.from(), w.to()),
                analyticsRepository.appointmentBreakdown(id, w.from(), w.to()),
                analyticsRepository.stockLevel(id)
        );
    }

    private static String csv(Object value) {
        if (value == null)
            return "";
        String s = value.toString();
        if (!s.isEmpty() && "=+-@\t\r".indexOf(s.charAt(0)) >= 0) {
            s = "'" + s;
        }
        return "\"" + s.replace("\"", "\"\"") + "\"";
    }

    private static String formatDate(Object value) {
        if (value == null) return "";

        Instant instant = (value instanceof Timestamp) ? ((Timestamp) value).toInstant() : (Instant)value;

        return FORMATER.format(instant);
    }

    public String exportCsv(UUID actorId, SystemRole role, UUID centerId, Instant from, Instant to) {
        TransfusionCenter center = centerService.requireStaffOf(actorId, role, centerId);
        UUID id = center == null ? null : center.getId();
        Window w = defaultWindow(from, to);

        StringBuilder sb = new StringBuilder("appointment_id,scheduled_at,status,validated_at,center,city,donor,email,blood_type\n");
        List<Object[]> result = analyticsRepository.donationRowsForExport(w.from(), w.to(), id);
        for (Object[] row : result) {
            sb.append(csv(row[0])).append(",")
                    .append(csv(formatDate(row[1]))).append(",")
                    .append(csv(row[2])).append(",")
                    .append(csv(formatDate(row[3]))).append(",")
                    .append(csv(row[4])).append(",")
                    .append(csv(row[5])).append(",")
                    .append(csv(row[6])).append(",")
                    .append(csv(row[7])).append(",")
                    .append(csv(row[8])).append("\n");
        }
        return sb.toString();
    }
}
