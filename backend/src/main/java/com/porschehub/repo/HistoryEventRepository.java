package com.porschehub.repo;

import com.porschehub.domain.HistoryEvent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HistoryEventRepository extends JpaRepository<HistoryEvent, Long> {
    List<HistoryEvent> findAllByOrderByEventYearAsc();
}
