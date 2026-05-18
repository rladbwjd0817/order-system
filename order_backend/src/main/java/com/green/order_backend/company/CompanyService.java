package com.green.order_backend.company;

import com.green.order_backend.common.NotFoundException;
import com.green.order_backend.store.DataStore;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CompanyService {

    private final DataStore dataStore;

    /**
     * authCode로 회사를 찾는다.
     * 없으면 NotFoundException → 404 응답.
     */
    public Company findByAuthCode(String authCode) {
        Company company = dataStore.findCompanyByAuthCode(authCode);
        if (company == null) {
            throw new NotFoundException("존재하지 않는 인증번호입니다.");
        }
        return company;
    }
}
