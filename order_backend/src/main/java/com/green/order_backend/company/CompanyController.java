package com.green.order_backend.company;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/companies")
@RequiredArgsConstructor
public class CompanyController {

    private final CompanyService companyService;

    /**
     * GET /api/companies/{authCode}
     * 회사 정보 조회.
     */
    @GetMapping("/{authCode}")
    public Company getCompany(@PathVariable String authCode) {
        return companyService.findByAuthCode(authCode);
    }
}
