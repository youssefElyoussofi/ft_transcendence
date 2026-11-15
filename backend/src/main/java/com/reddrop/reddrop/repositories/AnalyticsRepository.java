package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.dtos.analytic.*;
import com.reddrop.reddrop.enums.BloodType;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Repository
public class AnalyticsRepository {
    @PersistenceContext
    private EntityManager entityManager;

    public List<MonthlyDonations> donationsPerMonth(UUID centerId, Instant from, Instant to) {
        Query query;
        if (centerId != null) {
            query = entityManager.createNativeQuery("SELECT to_char(date_trunc('month', validated_at), 'YYYY-MM') AS month, COUNT(*) " +
                    "FROM appointments " +
                    "WHERE (current_donation_status = 'COMPLETED_AND_VALIDATED' AND center_id = :centerId) " +
                    "AND validated_at BETWEEN :from AND :to " +
                    "GROUP BY month " +
                    "ORDER BY month");
            query.setParameter("centerId", centerId);
        }
        else
            query = entityManager.createNativeQuery("SELECT to_char(date_trunc('month', validated_at), 'YYYY-MM') AS month, COUNT(*) " +
                    "FROM appointments " +
                    "WHERE (current_donation_status = 'COMPLETED_AND_VALIDATED') " +
                    "AND validated_at BETWEEN :from AND :to " +
                    "GROUP BY month " +
                    "ORDER BY month");
        query.setParameter("from", from);
        query.setParameter("to", to);
        List<Object[]> results = query.getResultList();
        return results.stream()
                .map(row -> {
                    String month = (String)row[0];
                    long donations = ((Number)row[1]).longValue();
                    return new MonthlyDonations(month, donations);
                }).toList();
    }

    public List<DonationsByBloodType> donationsByBloodType(UUID centerId, Instant from, Instant to) {
        Query query;
        if (centerId != null) {
            query = entityManager.createNativeQuery("SELECT users.blood_type, COUNT(*) " +
                    "FROM appointments JOIN users ON users.id = appointments.user_id " +
                    "WHERE (appointments.current_donation_status = 'COMPLETED_AND_VALIDATED') " +
                        "AND appointments.center_id = :centerId " +
                        "AND appointments.validated_at BETWEEN :from AND :to " +
                    "GROUP BY users.blood_type");
            query.setParameter("centerId", centerId);
        }
        else
            query = entityManager.createNativeQuery("SELECT users.blood_type, COUNT(*) " +
                    "FROM appointments JOIN users ON users.id = appointments.user_id " +
                    "WHERE (appointments.current_donation_status = 'COMPLETED_AND_VALIDATED') " +
                    "AND appointments.validated_at BETWEEN :from AND :to " +
                    "GROUP BY users.blood_type");
        query.setParameter("from", from);
        query.setParameter("to", to);
        List<Object[]> results = query.getResultList();
        return results.stream()
                .map(row -> {
                    BloodType bloodType = BloodType.valueOf((String) row[0]);
                    long donations = ((Number)row[1]).longValue();
                    return new DonationsByBloodType(bloodType, donations);
                }).toList();
    }

    public AppointmentBreakdown appointmentBreakdown(UUID centerId, Instant from, Instant to) {
        Query query;
        if (centerId != null) {
             query = entityManager.createNativeQuery("SELECT COUNT(*) AS booked, " +
                    "COUNT(*) FILTER (WHERE current_donation_status = 'COMPLETED_AND_VALIDATED') AS completed, " +
                    "COUNT(*) FILTER (WHERE current_donation_status = 'PENDING_WAITING_FOR_DONOR') AS pending, " +
                    "COUNT(*) FILTER (WHERE current_donation_status = 'CANCELLED_BY_DONOR') AS cancelled, " +
                    "COUNT(*) FILTER (WHERE current_donation_status = 'DONOR_DID_NOT_SHOW_UP') AS no_show " +
                    "FROM appointments " +
                    "WHERE (scheduled_date_and_time BETWEEN :from AND :to) " +
                    "AND center_id = :centerId");
            query.setParameter("centerId", centerId);
        }
        else
            query = entityManager.createNativeQuery("SELECT COUNT(*) AS booked, " +
                    "COUNT(*) FILTER (WHERE current_donation_status = 'COMPLETED_AND_VALIDATED') AS completed, " +
                    "COUNT(*) FILTER (WHERE current_donation_status = 'PENDING_WAITING_FOR_DONOR') AS pending, " +
                    "COUNT(*) FILTER (WHERE current_donation_status = 'CANCELLED_BY_DONOR') AS cancelled, " +
                    "COUNT(*) FILTER (WHERE current_donation_status = 'DONOR_DID_NOT_SHOW_UP') AS no_show " +
                    "FROM appointments " +
                    "WHERE (scheduled_date_and_time BETWEEN :from AND :to)");
        query.setParameter("from", from);
        query.setParameter("to", to);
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
        Query query;
        if (centerId != null) {
            query = entityManager.createNativeQuery("SELECT c.id, c.center_name, b.blood_type, b.quantity " +
                    "FROM transfusion_centers AS c JOIN blood_stock AS b ON c.id = b.center_id " +
                    "WHERE c.id = :centerId");
            query.setParameter("centerId", centerId);
        }
        else
            query = entityManager.createNativeQuery("SELECT c.id, c.center_name, b.blood_type, b.quantity " +
                    "FROM transfusion_centers AS c JOIN blood_stock AS b ON c.id = b.center_id");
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

    public Summary summary(UUID centerId, Instant from, Instant to) {
        Query query;
        if (centerId != null) {
            query = entityManager.createNativeQuery("SELECT " +
                    "COUNT(*) FILTER (WHERE a.current_donation_status = 'COMPLETED_AND_VALIDATED' AND a.validated_at BETWEEN :from AND :to), " +
                    "COUNT(DISTINCT a.user_id) " +
                    "FROM appointments AS a " +
                    "WHERE a.center_id = :centerId");
            query.setParameter("centerId", centerId);
        }
        else
            query = entityManager.createNativeQuery("SELECT " +
                    "COUNT(*) FILTER (WHERE a.current_donation_status = 'COMPLETED_AND_VALIDATED' AND a.validated_at BETWEEN :from AND :to), " +
                    "COUNT(DISTINCT a.user_id) " +
                    "FROM appointments AS a");
        query.setParameter("from", from);
        query.setParameter("to", to);
        Object[] result = (Object[])query.getSingleResult();
        long totalDonations = ((Number)result[0]).longValue();
        long totalDonors = ((Number)result[1]).longValue();
        long centers = 1;
        if (centerId == null) {
            query = entityManager.createNativeQuery("SELECT COUNT(*) FROM transfusion_centers");
            centers = ((Number)query.getSingleResult()).longValue();
        }
        AppointmentBreakdown appointmentBreakdown = appointmentBreakdown(centerId, from, to);
        if (centerId != null) {
            query = entityManager.createNativeQuery("SELECT COUNT(*) FROM appointments a WHERE a.center_id = :centerId AND a.current_donation_status = 'PENDING_WAITING_FOR_DONOR' AND a.scheduled_date_and_time >= now()");
            query.setParameter("centerId", centerId);
        }
        else
            query = entityManager.createNativeQuery("SELECT COUNT(*) FROM appointments a WHERE a.current_donation_status = 'PENDING_WAITING_FOR_DONOR' AND a.scheduled_date_and_time >= now()");

        long upcomingAppointments = ((Number)query.getSingleResult()).longValue();
        long closed = appointmentBreakdown.completed() + appointmentBreakdown.noShow();
        double noShowRatePercent = closed == 0 ? 0 : (double)(appointmentBreakdown.noShow()) / (double)closed * 100;
        noShowRatePercent = Math.round(noShowRatePercent * 10.0) / 10.0;
        return new Summary(
                totalDonations,
                totalDonors,
                centers,
                upcomingAppointments,
                noShowRatePercent);

    }
}
