package com.green.order_backend.product;

import com.green.order_backend.common.NotFoundException;
import com.green.order_backend.store.DataStore;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    /** 즐겨찾기는 최대 10개까지만 노출 */
    private static final int FAVORITE_LIMIT = 10;

    private final DataStore dataStore;

    /**
     * 회사별 즐겨찾기 제품 목록.
     * authCode가 잘못됐으면 404 던짐.
     */
    public List<FavoriteProduct> getFavoritesByAuthCode(String authCode) {
        // 회사부터 확인
        if (dataStore.findCompanyByAuthCode(authCode) == null) {
            throw new NotFoundException("존재하지 않는 인증번호입니다.");
        }

        List<FavoriteProduct> favorites = dataStore.findFavoriteProducts(authCode);

        // 최대 10개로 자르기
        if (favorites.size() > FAVORITE_LIMIT) {
            return favorites.subList(0, FAVORITE_LIMIT);
        }
        return favorites;
    }

    /** 전체 제품 목록 */
    public List<Product> getAllProducts() {
        return dataStore.findAllProducts();
    }
}
