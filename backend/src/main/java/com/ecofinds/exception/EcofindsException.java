package com.ecofinds.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public class EcofindsException extends RuntimeException {
    private final HttpStatus status;
    private final String message;

    public EcofindsException(String message, HttpStatus status) {
        super(message);
        this.message = message;
        this.status = status;
    }
}
