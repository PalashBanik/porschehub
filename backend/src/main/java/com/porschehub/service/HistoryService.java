package com.porschehub.service;

import com.porschehub.dto.Dtos.HistoryDto;
import com.porschehub.repo.HistoryEventRepository;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.stream.Collectors;

@Service
public class HistoryService {
    private final HistoryEventRepository repo;

    public HistoryService(HistoryEventRepository repo) {
        this.repo = repo;
    }

    @Cacheable("history")
    public ArrayList<HistoryDto> timeline() {
        return repo.findAllByOrderByEventYearAsc().stream()
                .map(HistoryDto::from)
                .collect(Collectors.toCollection(ArrayList::new));
    }
}
