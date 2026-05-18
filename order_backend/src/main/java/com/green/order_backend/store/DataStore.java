package com.green.order_backend.store;

import com.green.order_backend.company.Company;
import com.green.order_backend.product.FavoriteProduct;
import com.green.order_backend.product.Product;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 메모리 안에 들어 있는 임시 데이터 저장소.
 *
 * 원래는 Google Sheets에서 읽어와야 하지만, 아직 Sheets 연동 전이라 여기에 직접 데이터를 넣어둠.
 * 나중에 Sheets 연동되면 이 클래스만 갈아끼우면 됨.
 *
 * 회사·제품·즐겨찾기 데이터는 생성자에서 시드로 채워지고,
 * 주문은 호출될 때마다 orderSheets에 쌓인다 (날짜별로 분리).
 */
@Slf4j
@Component
public class DataStore {

    /** 회사 목록 */
    private final List<Company> companies = new ArrayList<>();

    /** 전체 제품 마스터 */
    private final List<Product> products = new ArrayList<>();

    /** authCode → 즐겨찾기 제품 목록 */
    private final Map<String, List<FavoriteProduct>> favoriteProducts = new HashMap<>();

    /** 발주일자 → 그 날짜 시트에 쌓인 주문들 */
    private final Map<LocalDate, List<OrderRow>> orderSheets = new HashMap<>();

    /**
     * 생성자 — 빈이 만들어질 때 한 번 실행됨.
     * 여기서 시드 데이터를 채워둔다.
     */
    public DataStore() {
        // 회사
        companies.add(new Company(1L, "A회사", "200145", "서울시 강남구"));
        companies.add(new Company(2L, "B상사", "200146", "부산시 해운대구"));

        // 전체 제품
        products.add(new Product("NY-90",  "나일론 90"));
        products.add(new Product("PL-200", "폴리에스터 200"));
        products.add(new Product("CT-100", "면 100"));
        products.add(new Product("SP-50",  "스판덱스 50"));
        products.add(new Product("WL-300", "울 300"));
        products.add(new Product("SK-150", "실크 150"));
        products.add(new Product("LN-80",  "린넨 80"));

        // 회사별 즐겨찾기
        List<FavoriteProduct> faves1 = new ArrayList<>();
        faves1.add(new FavoriteProduct("NY-90",  "나일90",  "나일론 90"));
        faves1.add(new FavoriteProduct("PL-200", "폴리200", "폴리에스터 200"));
        faves1.add(new FavoriteProduct("CT-100", "면100",   "면 100"));
        faves1.add(new FavoriteProduct("SP-50",  "스판50",  "스판덱스 50"));
        favoriteProducts.put("200145", faves1);

        List<FavoriteProduct> faves2 = new ArrayList<>();
        faves2.add(new FavoriteProduct("WL-300", "울300",   "울 300"));
        faves2.add(new FavoriteProduct("SK-150", "실크150", "실크 150"));
        favoriteProducts.put("200146", faves2);

        log.info("DataStore 시드 데이터 로드 완료 — 회사 {}곳, 제품 {}개",
                companies.size(), products.size());
    }

    // ─────────────────────────────────────────────
    // 회사
    // ─────────────────────────────────────────────

    /** authCode로 회사 찾기. 없으면 null. */
    public Company findCompanyByAuthCode(String authCode) {
        for (Company c : companies) {
            if (c.getAuthCode().equals(authCode)) {
                return c;
            }
        }
        return null;
    }

    // ─────────────────────────────────────────────
    // 제품
    // ─────────────────────────────────────────────

    /** 회사별 즐겨찾기 제품 목록. 없으면 빈 리스트. */
    public List<FavoriteProduct> findFavoriteProducts(String authCode) {
        List<FavoriteProduct> list = favoriteProducts.get(authCode);
        if (list == null) {
            return new ArrayList<>();
        }
        return list;
    }

    /** 전체 제품 목록. */
    public List<Product> findAllProducts() {
        return products;
    }

    // ─────────────────────────────────────────────
    // 주문
    // ─────────────────────────────────────────────

    /**
     * 해당 발주일자 시트에 주문 한 줄 추가.
     * 시트가 없으면 새로 만든다.
     */
    public void appendOrder(LocalDate sheetDate, OrderRow row) {
        List<OrderRow> sheet = orderSheets.get(sheetDate);
        if (sheet == null) {
            sheet = new ArrayList<>();
            orderSheets.put(sheetDate, sheet);
        }
        sheet.add(row);

        log.info("주문 저장됨 — 시트={}, No={}, 내용={}",
                sheetDate, sheet.size(), row);
    }
}
