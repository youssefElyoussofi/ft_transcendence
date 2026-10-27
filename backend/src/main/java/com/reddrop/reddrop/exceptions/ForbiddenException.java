package com.reddrop.reddrop.exceptions;

import org.springframework.http.HttpStatus;

public class ForbiddenException extends ApiException {
    private static final long serialVersionUID = 1L;


    public ForbiddenException(String code, String message) {
        super(HttpStatus.FORBIDDEN, code, message);
    }
}
