package com.green.order_backend.order;

import com.green.order_backend.common.NotFoundException;
import com.green.order_backend.company.Company;
import com.green.order_backend.store.BusinessDayUtil;
import com.green.order_backend.store.DataStore;
import com.green.order_backend.store.OrderRow;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderService {

    private final DataStore dataStore;
    private final BusinessDayUtil businessDayUtil;

    /**
     * 주문 등록.
     *
     * 처리 순서:
     *   1) authCode로 회사 찾기 (없으면 404)
     *   2) 발주일자 = 오늘 기준 다음 영업일
     *   3) 납품처 비었으면 주문처 이름으로 채움
     *   4) 사이즈 문자열 만들기 ("100 x 50 x 3")
     *   5) DataStore에 시트 한 줄 추가
     *   6) 성공 응답
     */
    public OrderResponse place(OrderRequest req) {
        // 1) 회사 검증
        Company company = dataStore.findCompanyByAuthCode(req.getAuthCode());
        if (company == null) {
            throw new NotFoundException("존재하지 않는 인증번호입니다.");
        }

        // 2) 발주일자 계산
        LocalDate today = LocalDate.now();
        LocalDate orderDate = businessDayUtil.nextBusinessDay(today);

        // 3) 납품처 처리 — 비어있으면 주문처와 동일
        String deliverTo;
        if (req.getDeliverTo() == null || req.getDeliverTo().trim().isEmpty()) {
            deliverTo = company.getCompanyName();
        } else {
            deliverTo = req.getDeliverTo().trim();
        }

        // 4) 사이즈 문자열
        String size = req.getWidth() + " x " + req.getLength() + " x " + req.getRolls();

        // 5) 시트에 한 줄 추가
        OrderRow row = new OrderRow(
                req.getProductCode(),
                req.getProductName(),
                size,
                company.getCompanyName(),
                deliverTo,
                orderDate
        );
        dataStore.appendOrder(orderDate, row);

        log.info("주문 처리 완료 — authCode={}, 회사={}, 제품={}, 발주일자={}",
                req.getAuthCode(), company.getCompanyName(), req.getProductCode(), orderDate);

        // 6) 응답
        return new OrderResponse(true, "주문이 완료되었습니다.", orderDate.toString());
    }
}
