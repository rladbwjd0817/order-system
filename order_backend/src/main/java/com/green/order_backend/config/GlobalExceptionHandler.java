package com.green.order_backend.config;

import com.green.order_backend.common.ErrorResponse;
import com.green.order_backend.common.NotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/**
 * 모든 컨트롤러에서 발생한 예외를 한곳에서 잡아서 일관된 JSON으로 응답.
 *
 * - NotFoundException → 404
 * - 검증 실패(@Valid 위반) → 400
 * - 그 외 → 500
 */
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    /** 404 - 존재하지 않는 데이터 */
    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(NotFoundException ex) {
        log.warn("Not found: {}", ex.getMessage());
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(new ErrorResponse(404, ex.getMessage()));
    }

    /** 400 - 잘못된 요청 (필수값 누락 등) */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException ex) {
        log.warn("Validation failed: {}", ex.getMessage());
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(new ErrorResponse(400, "잘못된 요청입니다. 필수값을 확인해 주세요."));
    }

    /** 500 - 그 외 모든 예외 */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleEtc(Exception ex) {
        log.error("Server error", ex);
        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponse(500, "서버 내부 에러가 발생했습니다."));
    }
}
