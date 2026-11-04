package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.appointment.EligibilityQuestionnaireRequest;
import com.reddrop.reddrop.dtos.appointment.EligibilityResultResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    private final UserService userService;
    private final EligibilityRuleEngine eligibilityRuleEngine;

    @Transactional(readOnly = true)
    public EligibilityResultResponse check(UUID donorId, EligibilityQuestionnaireRequest request) {
        List<String> failed = eligibilityRuleEngine.evaluate(userService.getEntity(donorId),request);
        return new EligibilityResultResponse(failed.isEmpty(),failed);
    }

    public void releasePendingSeat(UUID userId) {

    }
}
