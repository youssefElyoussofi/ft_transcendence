package com.reddrop.reddrop.exceptions;

import org.springframework.http.HttpStatus;

import java.util.List;

public class NotEligibleException extends ApiException {

    public NotEligibleException(List<String> failedRules) {

        super(
                HttpStatus.UNPROCESSABLE_ENTITY,
                "NOT_ELIGIBLE",
                "Donor is not eligible cause failed rules",
                failedRules
        );
    }
}
