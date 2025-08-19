package com.athen_backend.exception;

public class FeedbackNotFound extends RuntimeException {

    public FeedbackNotFound (String message) {
        super(message);
    }
}
