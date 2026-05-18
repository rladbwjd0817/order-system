package com.green.order_backend.common;

/**
 * 데이터를 못 찾았을 때 던지는 예외.
 * (예: 잘못된 authCode)
 *
 * GlobalExceptionHandler에서 잡아서 404로 응답한다.
 */
public class NotFoundException extends RuntimeException {

    public NotFoundException(String message) {
        super(message);
    }
}
