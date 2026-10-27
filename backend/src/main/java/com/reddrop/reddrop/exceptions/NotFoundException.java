package com.reddrop.reddrop.exceptions;

import org.springframework.http.HttpStatus;

public class NotFoundException extends ApiException {
    private static final long serialVersionUID = 1L;


    public NotFoundException(String what, Object id) {
        this(what + " not found: " + id);
    }

    public NotFoundException(String message) {
        super(HttpStatus.NOT_FOUND, "NOT_FOUND", message);
    }
}
