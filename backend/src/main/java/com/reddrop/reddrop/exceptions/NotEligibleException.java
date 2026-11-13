package com.reddrop.reddrop.exceptions;

import org.springframework.http.HttpStatus;

import java.util.List;

/**
 * Raised when the eligibility questionnaire fails. {@code details} carries EVERY
 * failed rule code (not just the first one) so the donor sees the full picture.
 */
public class NotEligibleException extends ApiException {
    private static final long serialVersionUID = 1L;


    public NotEligibleException(List<String> failedRules) {

        super(
                HttpStatus.UNPROCESSABLE_ENTITY,
                "NOT_ELIGIBLE",
                "Donor is not eligible cause failed rules",
                failedRules
        );
    }
}
