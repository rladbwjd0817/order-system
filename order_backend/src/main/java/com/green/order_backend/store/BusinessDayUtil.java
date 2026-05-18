package com.green.order_backend.store;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

/**
 * 영업일 계산 유틸.
 *
 * - 토/일은 무조건 휴일
 * - 공휴일은 한국천문연구원 API로 받아와야 하지만, 아직 API 키가 없어서
 *   매년 고정된 양력 공휴일만 하드코딩으로 처리한다.
 *   (설/추석/대체공휴일은 API 연동되면 정확하게 들어옴)
 */
@Slf4j
@Component
public class BusinessDayUtil {

    /** 미리 채워둔 공휴일 목록 (올해 + 내년 + 그 다음해) */
    private final List<LocalDate> holidays = new ArrayList<>();

    public BusinessDayUtil() {
        int year = LocalDate.now().getYear();
        addFixedHolidays(year);
        addFixedHolidays(year + 1);
        addFixedHolidays(year + 2);

        log.info("BusinessDayUtil 초기화 — 공휴일 {}개 등록", holidays.size());
    }

    /** 해당 연도의 매년 고정 양력 공휴일을 추가. */
    private void addFixedHolidays(int year) {
        holidays.add(LocalDate.of(year, 1, 1));    // 신정
        holidays.add(LocalDate.of(year, 3, 1));    // 삼일절
        holidays.add(LocalDate.of(year, 5, 5));    // 어린이날
        holidays.add(LocalDate.of(year, 6, 6));    // 현충일
        holidays.add(LocalDate.of(year, 8, 15));   // 광복절
        holidays.add(LocalDate.of(year, 10, 3));   // 개천절
        holidays.add(LocalDate.of(year, 10, 9));   // 한글날
        holidays.add(LocalDate.of(year, 12, 25));  // 성탄절
    }

    /**
     * 주어진 날짜의 "다음 영업일"을 구한다.
     * 예) 금요일에 주문 → 다음 월요일 (월요일이 공휴일이면 그 다음 평일)
     */
    public LocalDate nextBusinessDay(LocalDate from) {
        LocalDate date = from.plusDays(1);
        while (isWeekend(date) || isHoliday(date)) {
            date = date.plusDays(1);
        }
        return date;
    }

    /** 토/일 여부 */
    private boolean isWeekend(LocalDate date) {
        DayOfWeek day = date.getDayOfWeek();
        return day == DayOfWeek.SATURDAY || day == DayOfWeek.SUNDAY;
    }

    /** 공휴일 여부 */
    private boolean isHoliday(LocalDate date) {
        return holidays.contains(date);
    }
}
