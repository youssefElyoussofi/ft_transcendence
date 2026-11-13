package com.reddrop.reddrop.dtos.appointment;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record BookAppointmentRequest(@NotNull UUID slotId,@NotNull @Valid EligibilityQuestionnaireRequest questionnaire) {
}
