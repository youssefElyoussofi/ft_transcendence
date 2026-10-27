package com.reddrop.reddrop.exceptions;

import java.time.Instant;
import java.util.List;

/**
 * The single error shape every failing endpoint returns, so the Angular error
 * interceptor only ever has to understand one JSON body.
 *
 * @param timestamp when the error happened
 * @param status    HTTP status code
 * @param error     HTTP reason phrase
 * @param code      stable machine key the frontend translates, e.g. SLOT_FULL
 * @param message   English fallback text, for logs and Swagger
 * @param path      the request path
 * @param details   extra machine keys, e.g. every failed eligibility rule or
 *                  every field that failed Bean Validation
 */
public record ApiError(
        Instant timestamp,
        int status,
        String error,
        String code,
        String message,
        String path,
        List<String> details) {
}
