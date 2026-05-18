package com.green.order_backend.order;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 프론트에서 보내는 주문 요청 JSON의 형태.
 * (DB 컬럼 아님 — 그냥 요청 본문을 자바 객체로 받기 위한 클래스)
 *
 * @Valid가 붙은 컨트롤러로 들어올 때 아래 어노테이션들로 검증된다.
 * 검증 실패 → GlobalExceptionHandler에서 400 응답.
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class OrderRequest {

    @NotBlank(message = "authCode는 필수입니다.")
    private String authCode;

    @NotBlank(message = "productCode는 필수입니다.")
    private String productCode;

    @NotBlank(message = "productName은 필수입니다.")
    private String productName;

    @NotNull(message = "width는 필수입니다.")
    @Min(value = 1, message = "width는 1 이상이어야 합니다.")
    private Integer width;

    @NotNull(message = "length는 필수입니다.")
    @Min(value = 1, message = "length는 1 이상이어야 합니다.")
    private Integer length;

    @NotNull(message = "rolls는 필수입니다.")
    @Min(value = 1, message = "rolls는 1 이상이어야 합니다.")
    private Integer rolls;

    /** 미입력 가능 — null 또는 빈 문자열이면 주문처와 동일하게 처리됨 */
    private String deliverTo;
}
