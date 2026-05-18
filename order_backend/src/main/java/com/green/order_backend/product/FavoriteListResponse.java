package com.green.order_backend.product;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

/**
 * 즐겨찾기 제품 목록 응답.
 * { "products": [ ... ] } 형태로 내보내기 위한 wrapper.
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class FavoriteListResponse {

    private List<FavoriteProduct> products;
}
