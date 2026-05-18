package com.green.order_backend.company;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 회사 정보.
 * GET /api/companies/{authCode} 응답으로 그대로 나간다.
 */
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Company {

    private long companyId;
    private String companyName;
    private String authCode;
    private String address;
}
