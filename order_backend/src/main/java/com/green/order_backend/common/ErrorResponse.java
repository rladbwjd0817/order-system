package com.green.order_backend.common;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 에러가 발생했을 때 클라이언트로 내려가는 JSON 형태.
 *
 * 예: { "status": 404, "message": "존재하지 않는 인증번호입니다." }
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ErrorResponse {

    private int status;
    private String message;
}
