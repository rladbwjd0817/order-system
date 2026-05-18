package com.green.order_backend.product;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 회사별 즐겨찾기 제품.
 * - displayName  : 그 회사 기준의 표시명 (UI 라디오버튼에 표시)
 * - officialName : 공식 제품명 (시트에 저장될 이름)
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class FavoriteProduct {

    private String productCode;
    private String displayName;
    private String officialName;
}
