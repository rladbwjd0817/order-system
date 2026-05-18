package com.green.order_backend.product;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

/**
 * 제품 목록 응답.
 *
 * API 명세서가 { "products": [ ... ] } 형태를 요구해서
 * 그 모양으로 감싸기 위한 클래스.
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ProductListResponse {

    private List<Product> products;
}
