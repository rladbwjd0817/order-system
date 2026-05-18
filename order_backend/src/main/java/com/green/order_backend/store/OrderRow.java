package com.green.order_backend.store;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

import java.time.LocalDate;

/**
 * 주문 시트에 저장될 한 행.
 *
 * Google Sheets 컬럼:
 *   No | 제품코드 | 제품명 | 사이즈(W x L x R) | 주문처 | 납품처 | 발주일자
 *
 * (No는 시트에서 자동 부여되니까 이 클래스엔 없음)
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@ToString
public class OrderRow {

    private String productCode;
    private String productName;
    private String size;         // "100 x 50 x 3"
    private String companyName;  // 주문처
    private String deliverTo;    // 납품처
    private LocalDate orderDate; // 발주일자
}
