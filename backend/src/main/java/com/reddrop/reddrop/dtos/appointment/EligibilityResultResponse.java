package com.reddrop.reddrop.dtos.appointment;

import java.util.List;

public record EligibilityResultResponse(boolean eligible, List<String> failedRuleCodes) {
}
