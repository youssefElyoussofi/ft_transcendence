package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.appointment.EligibilityQuestionnaireRequest;
import com.reddrop.reddrop.dtos.appointment.EligibilityResultResponse;
import com.reddrop.reddrop.entities.User;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;
import java.util.ArrayList;
import java.util.List;

@Component
public class EligibilityRuleEngine {

    public List<String> evaluate(User donor, EligibilityQuestionnaireRequest questionnaire){
        List<String> failed = new ArrayList<>();

        if (!donor.isEligibleOnCooldown(Instant.now()))
            failed.add("WITHIN_COOLDOWN");

        int Age = Period.between(donor.getDateOfBirth(),LocalDate.now()).getYears();
        if (Age < 18 || Age > 65)
            failed.add("AGE_OUT_OF_RANGE");

        if (questionnaire.weightKg() < 50)
            failed.add("WEIGHT_TOO_LOW");
        if (questionnaire.takingDisqualifyingMedication())
            failed.add("DISQUALIFYING_MEDICATION");
        if (questionnaire.currentIllnessOrFever())
            failed.add("CURRENT_ILLNESS_OR_FEVER");
        if (questionnaire.pregnantOrRecentChildbirth())
            failed.add("PREGNANCY_OR_RECENT_CHILDBIRTH");
        if (questionnaire.surgeryInLastSixMonths())
            failed.add("RECENT_SURGERY");
        if (questionnaire.recentTattooOrPiercing())
            failed.add("RECENT_TATTOO_OR_PIERCING");

        return failed;
    }
}
