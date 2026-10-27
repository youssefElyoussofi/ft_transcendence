package com.reddrop.reddrop.exceptions;

import org.springframework.http.HttpStatus;

public class UnauthorizedException extends ApiException {
    private static final long serialVersionUID = 1L;


    public UnauthorizedException(String code, String message) {
        super(HttpStatus.UNAUTHORIZED, code, message);
    }
}
