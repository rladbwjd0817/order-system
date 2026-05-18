package com.green.order_backend.order;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    /**
     * POST /api/orders
     * 주문 등록.
     *
     * @Valid → OrderRequest에 붙은 @NotBlank/@NotNull/@Min 검사 실행.
     *          하나라도 어기면 GlobalExceptionHandler가 400으로 응답.
     */
    @PostMapping
    public OrderResponse createOrder(@Valid @RequestBody OrderRequest request) {
        return orderService.place(request);
    }
}
