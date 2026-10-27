package com.reddrop.reddrop.exceptions;

import org.springframework.http.HttpStatus;

public class BadRequestException extends ApiException {
    private static final long serialVersionUID = 1L;


    public BadRequestException(String code, String message) {
        super(HttpStatus.BAD_REQUEST, code, message);
    }
}
