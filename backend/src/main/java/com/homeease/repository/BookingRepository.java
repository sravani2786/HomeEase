package com.homeease.repository;

import com.homeease.entity.Booking;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BookingRepository
        extends JpaRepository<Booking, Long> {

    List<Booking> findByUser_Id(Long userId);

    @Modifying(clearAutomatically = true)
    @Query("""
        UPDATE Booking b
        SET b.status = 'CANCELLED'
        WHERE b.id = :id
        AND b.user.id = :userId
        AND b.status = 'PENDING'
        """)
    int cancelBooking(
        @Param("id") Long id,
        @Param("userId") Long userId
    );

    @Modifying(clearAutomatically = true)
    @Query("""
        UPDATE Booking b
        SET b.status = :newStatus
        WHERE b.id = :id
        AND b.status = :oldStatus
        """)
    int updateBookingStatus(
        @Param("id") Long id,
        @Param("oldStatus") String oldStatus,
        @Param("newStatus") String newStatus
    );
}