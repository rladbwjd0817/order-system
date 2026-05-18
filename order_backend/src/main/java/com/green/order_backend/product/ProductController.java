package com.green.order_backend.product;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    /**
     * GET /api/companies/{authCode}/products
     * 회사별 즐겨찾기 제품 목록.
     */
    @GetMapping("/api/companies/{authCode}/products")
    public FavoriteListResponse getFavorites(@PathVariable String authCode) {
        return new FavoriteListResponse(
                productService.getFavoritesByAuthCode(authCode)
        );
    }

    /**
     * GET /api/products
     * 전체 제품 목록 (즐겨찾기 외 다른 제품 주문 시 사용).
     */
    @GetMapping("/api/products")
    public ProductListResponse getAllProducts() {
        return new ProductListResponse(
                productService.getAllProducts()
        );
    }
}
