package com.green.order_backend.product;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 전체 제품 마스터.
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Product {

    private String productCode;
    private String displayName;
}
