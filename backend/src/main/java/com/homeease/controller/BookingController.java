package com.homeease.controller;

import com.homeease.dto.BookingRequest;
import com.homeease.entity.Booking;
import com.homeease.entity.User;
import com.homeease.repository.UserRepository;
import com.homeease.service.BookingService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.time.LocalDate;
import java.time.LocalTime;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;
    private final UserRepository userRepository;

    private User getCurrentUser(Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated()) {

            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Please login"
            );
        }

        return userRepository
            .findByEmail(authentication.getName())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "User not found"
            ));
    }

    @PostMapping
    public ResponseEntity<?> createBooking(
            @Valid @RequestBody BookingRequest request,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        Booking booking =
            bookingService.createBooking(request, user);

        return ResponseEntity.status(HttpStatus.CREATED)
            .body(Map.of(
                "message", "Booking successful",
                "bookingId", booking.getId(),
                "status", booking.getStatus()
            ));
    }

    @GetMapping("/my")
    public List<BookingResponse> getMyBookings(
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        return bookingService.getMyBookings(user.getId())
            .stream()
            .map(booking -> new BookingResponse(
                booking.getId(),
                booking.getService(),
                booking.getName(),
                booking.getPhone(),
                booking.getDate(),
                booking.getTime(),
                booking.getAddress(),
                booking.getDescription(),
                booking.getStatus()
            ))
            .toList();
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelBooking(
            @PathVariable("id") Long id,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        Booking booking =
            bookingService.cancelBooking(id, user.getId());

        return ResponseEntity.ok(Map.of(
            "message", "Booking cancelled successfully",
            "bookingId", booking.getId(),
            "status", booking.getStatus()
        ));
    }

    public record BookingResponse(
        Long id,
        String service,
        String name,
        String phone,
        LocalDate date,
        LocalTime time,
        String address,
        String description,
        String status
    ) {}
}