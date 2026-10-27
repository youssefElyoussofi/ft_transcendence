package com.reddrop.reddrop.exceptions;

import lombok.Getter;
import org.springframework.http.HttpStatus;

import java.util.List;

/**
 * Base class for every error RedDrop raises on purpose.
 *
 * <p>{@code code} is a stable machine-readable key (for example {@code SLOT_FULL}).
 * The frontend translates it; the {@code message} here is only an English fallback
 * for logs and for API clients such as Swagger UI.</p>
 */
@Getter
public class ApiException extends RuntimeException {
    private static final long serialVersionUID = 1L;


    private final HttpStatus status;
    private final String code;
    private final transient List<String> details;

    public ApiException(HttpStatus status, String code, String message) {
        this(status, code, message, List.of());
    }

    public ApiException(HttpStatus status, String code, String message, List<String> details) {
        super(message);
        this.status = status;
        this.code = code;
        this.details = List.copyOf(details);
    }
}
