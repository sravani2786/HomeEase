package com.homeease.dto;

import lombok.Getter;
import lombok.Setter;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Getter
@Setter
public class BookingRequest {

    @NotBlank
    private String service;

    @NotBlank
    private String name;

    @NotBlank
    @Pattern(regexp = "[0-9]{10}")
    private String phone;

    @NotNull
    @FutureOrPresent
    private LocalDate date;

    @NotNull
    private LocalTime time;

    @NotBlank
    @Size(max = 500)
    private String address;

    @NotBlank
    @Size(max = 1000)
    private String description;
}