package com.homeease.service;

import com.homeease.dto.BookingRequest;
import com.homeease.entity.Booking;
import com.homeease.entity.User;
import com.homeease.repository.BookingRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;

    private static final Map<String, Set<String>> TRANSITIONS =
        Map.of(
            "PENDING", Set.of("CONFIRMED", "REJECTED"),
            "CONFIRMED", Set.of("IN_PROGRESS", "CANCELLED"),
            "IN_PROGRESS", Set.of("COMPLETED")
        );

    public Booking createBooking(
            BookingRequest request, User user) {

        Booking booking = new Booking();

        booking.setUser(user);
        booking.setService(request.getService());
        booking.setName(request.getName());
        booking.setPhone(request.getPhone());
        booking.setDate(request.getDate());
        booking.setTime(request.getTime());
        booking.setAddress(request.getAddress());
        booking.setDescription(request.getDescription());
        booking.setStatus("PENDING");

        return bookingRepository.save(booking);
    }

    public List<Booking> getMyBookings(Long userId) {
        return bookingRepository.findByUser_Id(userId);
    }

    @Transactional
    public Booking cancelBooking(Long bookingId, Long userId) {

        int updated = bookingRepository.cancelBooking(
            bookingId, userId
        );

        if (updated == 0) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Booking cannot be cancelled"
            );
        }

        return bookingRepository.findById(bookingId)
            .orElseThrow();
    }

    @Transactional
    public String updateStatus(Long id, String newStatus) {

        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Booking not found"
            ));

        String oldStatus = booking.getStatus();

        if (newStatus == null ||
            !TRANSITIONS.getOrDefault(oldStatus, Set.of())
                .contains(newStatus)) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid status transition"
            );
        }

        int updated = bookingRepository.updateBookingStatus(
            id, oldStatus, newStatus
        );

        if (updated == 0) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Booking status changed. Please refresh."
            );
        }

        return newStatus;
    }
}