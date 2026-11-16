package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.dtos.analytic.*;
import com.reddrop.reddrop.enums.BloodType;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import org.springframework.stereotype.Repository;

import java.sql.Timestamp;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@Repository
public class AnalyticsRepository {
    @PersistenceContext
    private EntityManager entityManager;

    private void setCommonParameters(Query query, UUID centerId, Instant from, Instant to) {
        query.setParameter("centerId", centerId);
        query.setParameter("from", from);
        query.setParameter("to", to);
    }

    public List<MonthlyDonations> donationsPerMonth(UUID centerId, Instant from, Instant to) {
        Query query = entityManager.createNativeQuery("SELECT to_char(date_trunc('month', validated_at), 'YYYY-MM') AS month, COUNT(*) " +
                "FROM appointments " +
                "WHERE (current_donation_status = 'COMPLETED_AND_VALIDATED' AND (CAST(:centerId AS UUID) IS NULL OR center_id = :centerId)) " +
                "AND validated_at BETWEEN :from AND :to " +
                "GROUP BY month " +
                "ORDER BY month");
        setCommonParameters(query, centerId, from, to);
        List<Object[]> results = query.getResultList();
        return results.stream()
                .map(row -> {
                    String month = (String)row[0];
                    long donations = ((Number)row[1]).longValue();
                    return new MonthlyDonations(month, donations);
                }).toList();
    }

    public List<DonationsByBloodType> donationsByBloodType(UUID centerId, Instant from, Instant to) {
        Query query = entityManager.createNativeQuery("SELECT u.blood_type, COUNT(*) " +
                "FROM appointments a JOIN users u ON u.id = a.user_id " +
                "WHERE (u.blood_type IS NOT NULL AND a.current_donation_status = 'COMPLETED_AND_VALIDATED') " +
                    "AND (CAST(:centerId AS UUID) IS NULL OR a.center_id = :centerId) " +
                    "AND a.validated_at BETWEEN :from AND :to " +
                "GROUP BY u.blood_type");
        setCommonParameters(query, centerId, from, to);
        List<Object[]> results = query.getResultList();
        return results.stream()
                .map(row -> {
                    BloodType bloodType = BloodType.valueOf((String) row[0]);
                    long donations = ((Number)row[1]).longValue();
                    return new DonationsByBloodType(bloodType, donations);
                }).toList();
    }

    public AppointmentBreakdown appointmentBreakdown(UUID centerId, Instant from, Instant to) {
        Query query = entityManager.createNativeQuery("SELECT COUNT(*) AS booked, " +
                "COUNT(*) FILTER (WHERE current_donation_status = 'COMPLETED_AND_VALIDATED') AS completed, " +
                "COUNT(*) FILTER (WHERE current_donation_status = 'PENDING_WAITING_FOR_DONOR') AS pending, " +
                "COUNT(*) FILTER (WHERE current_donation_status = 'CANCELLED_BY_DONOR') AS cancelled, " +
                "COUNT(*) FILTER (WHERE current_donation_status = 'DONOR_DID_NOT_SHOW_UP') AS no_show " +
                "FROM appointments " +
                "WHERE (scheduled_date_and_time BETWEEN :from AND :to) " +
                "AND (CAST(:centerId AS UUID) IS NULL OR center_id = :centerId)");
        setCommonParameters(query, centerId, from, to);
        Object[] result = (Object[]) query.getSingleResult();
        return new AppointmentBreakdown(
                ((Number)result[0]).longValue(),
                ((Number)result[1]).longValue(),
                ((Number)result[2]).longValue(),
                ((Number)result[3]).longValue(),
                ((Number)result[4]).longValue()
        );
    }

    public List<StockLevel> stockLevel(UUID centerId) {
        Query query = entityManager.createNativeQuery("SELECT c.id, c.center_name, b.blood_type, b.quantity " +
                "FROM transfusion_centers AS c JOIN blood_stock AS b ON c.id = b.center_id " +
                "WHERE (CAST(:centerId AS UUID) IS NULL OR c.id = :centerId) ORDER BY c.center_name, b.blood_type");
        query.setParameter("centerId", centerId);
        List<Object[]> result = query.getResultList();
        return result
                .stream()
                .map(row -> {
                    UUID stockCenterId = (UUID)row[0];
                    String centerName = (String) row[1];
                    BloodType bloodType = BloodType.valueOf((String) row[2]);
                    int quantity = ((Number)row[3]).intValue();
                    return new StockLevel(stockCenterId, centerName, bloodType, quantity);
                })
                .toList();
    }

    private double calculateNoShowRate(AppointmentBreakdown appointmentBreakdown) {
        long closed = appointmentBreakdown.completed() + appointmentBreakdown.noShow();
        if (closed == 0)
            return 0;
        double noShowRatePercent = (double)(appointmentBreakdown.noShow()) / (double)closed * 100;
        return Math.round(noShowRatePercent * 10.0) / 10.0;
    }

    public Summary summary(UUID centerId, Instant from, Instant to) {
        Query query = entityManager.createNativeQuery("SELECT " +
                "COUNT(*) FILTER (WHERE a.current_donation_status = 'COMPLETED_AND_VALIDATED' AND a.validated_at BETWEEN :from AND :to), " +
                "COUNT(DISTINCT a.user_id) " +
                "FROM appointments AS a " +
                "WHERE (CAST(:centerId AS UUID) IS NULL OR a.center_id = :centerId)");
        setCommonParameters(query, centerId, from, to);
        Object[] result = (Object[])query.getSingleResult();

        long totalDonations = ((Number)result[0]).longValue();
        long totalDonors = ((Number)result[1]).longValue();
        long centers = 1;
        if (centerId == null) {
            query = entityManager.createNativeQuery("SELECT COUNT(*) FROM transfusion_centers");
            centers = ((Number)query.getSingleResult()).longValue();
        }

        query = entityManager.createNativeQuery("SELECT COUNT(*) FROM appointments a WHERE (CAST(:centerId AS UUID) IS NULL OR center_id = :centerId) AND a.current_donation_status = 'PENDING_WAITING_FOR_DONOR' AND a.scheduled_date_and_time >= now()");
        query.setParameter("centerId", centerId);
        long upcomingAppointments = ((Number)query.getSingleResult()).longValue();

        AppointmentBreakdown appointmentBreakdown = appointmentBreakdown(centerId, from, to);
        double noShowRatePercent = calculateNoShowRate(appointmentBreakdown);

        return new Summary(
                totalDonations,
                totalDonors,
                centers,
                upcomingAppointments,
                noShowRatePercent);
    }

    public List<Object[]> donationRowsForExport(Instant from, Instant to, UUID centerId) {
        Query query = entityManager.createNativeQuery("SELECT a.id, a.scheduled_date_and_time, a.current_donation_status, a.validated_at, c.center_name, c.center_city_location, u.name, u.email, u.blood_type " +
                "FROM appointments a " +
                "JOIN transfusion_centers c ON a.center_id = c.id " +
                "JOIN users u ON a.user_id = u.id " +
                "WHERE (CAST(:centerId AS UUID) IS NULL OR :centerId = a.center_id) AND a.scheduled_date_and_time BETWEEN :from AND :to " +
                "ORDER BY a.scheduled_date_and_time DESC");

        setCommonParameters(query, centerId, from, to);

        return query.getResultList();
    }
}
