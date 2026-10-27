package com.reddrop.reddrop.config;

public final class ApiPaths {

    /** Every API version lives under this prefix. Used by checks that mean "any API path". */
    public static final String ROOT = "/api";

    /** Version 1 of the REST API. */
    public static final String V1 = ROOT + "/v1";

    private ApiPaths() {
    }
}