package com.green.order_backend.order;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 주문 등록 결과 응답 JSON.
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class OrderResponse {

    private boolean success;
    private String message;
    private String orderDate;  // 성공 시에만 채워짐
}
