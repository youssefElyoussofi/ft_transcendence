package com.reddrop.reddrop.dtos.slot;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.time.LocalTime;

public record GenerateSlotsRequest(@NotNull LocalDate fromDate,
                                   @NotNull LocalDate toDate,
                                   @NotNull LocalTime dailyStart,
                                   @NotNull LocalTime dailyEnd,
                                   @NotNull @Min(1) @Max(100) Integer capacity,
                                   boolean skipWeekends) {
}
