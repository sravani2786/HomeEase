package com.homeease.controller;

import com.homeease.entity.Booking;
import com.homeease.entity.User;
import com.homeease.repository.BookingRepository;
import com.homeease.repository.UserRepository;
import com.homeease.service.BookingService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.time.LocalDate;
import java.time.LocalTime;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final BookingService bookingService;

    @GetMapping("/me")
    public CustomerResponse getAdmin(
            Authentication authentication) {

        User user = userRepository
            .findByEmail(authentication.getName())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.UNAUTHORIZED
            ));

        return new CustomerResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getPhone(),
            user.getRole()
        );
    }

    @GetMapping("/dashboard")
    @Transactional(readOnly = true)
    public Map<String, Object> dashboard() {

        List<BookingResponse> bookings =
            bookingRepository.findAll()
            .stream()
            .map(booking -> new BookingResponse(
                booking.getId(),
                booking.getService(),
                booking.getName(),
                booking.getUser().getEmail(),
                booking.getPhone(),
                booking.getDate(),
                booking.getTime(),
                booking.getAddress(),
                booking.getDescription(),
                booking.getStatus()
            ))
            .toList();

        List<CustomerResponse> customers =
            userRepository.findAll()
            .stream()
            .filter(user -> "CUSTOMER".equals(user.getRole()))
            .map(user -> new CustomerResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole()
            ))
            .toList();

        return Map.of(
            "bookings", bookings,
            "customers", customers
        );
    }

    @PutMapping("/bookings/{id}/status")
    public Map<String, Object> updateStatus(
            @PathVariable("id") Long id,
            @RequestBody StatusRequest request) {

        String status = bookingService.updateStatus(
            id, request.status()
        );

        return Map.of(
            "message", "Booking status updated",
            "bookingId", id,
            "status", status
        );
    }

    public record StatusRequest(String status) {}

    public record CustomerResponse(
        Long id,
        String name,
        String email,
        String phone,
        String role
    ) {}

    public record BookingResponse(
        Long id,
        String service,
        String name,
        String email,
        String phone,
        LocalDate date,
        LocalTime time,
        String address,
        String description,
        String status
    ) {}
}