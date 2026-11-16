package com.reddrop.reddrop.dtos.appointment;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record EligibilityQuestionnaireRequest(
        @NotNull @Min(30) @Max(250) int weightKg,
        @NotNull boolean recentTattooOrPiercing,
        @NotNull boolean currentIllnessOrFever,
        @NotNull boolean pregnantOrRecentChildbirth,
        @NotNull boolean takingDisqualifyingMedication,
        @NotNull boolean surgeryInLastSixMonths) {
}
