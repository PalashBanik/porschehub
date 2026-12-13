package com.porschehub.service;

import com.porschehub.domain.FuelType;
import com.porschehub.dto.Dtos.CarDto;

import java.util.Comparator;
import java.util.List;
import java.util.Locale;

/** Filtering and sorting on top of the cached catalogue. */
public final class CarSearch {
    private CarSearch() {}

    public static List<CarDto> filter(List<CarDto> all, String q, String series, FuelType fuel,
                                      Integer minPrice, Integer maxPrice, Integer minPower, String sort) {
        String needle = q == null ? "" : q.trim().toLowerCase(Locale.ROOT);
        Comparator<CarDto> order = switch (sort == null ? "" : sort) {
            case "price_asc" -> Comparator.comparing(CarDto::basePrice);
            case "price_desc" -> Comparator.comparing(CarDto::basePrice).reversed();
            case "power_desc" -> Comparator.comparing(CarDto::powerHp).reversed();
            case "speed_asc" -> Comparator.comparing(CarDto::zeroToHundred);
            default -> null;
        };
        var stream = all.stream()
                .filter(c -> needle.isEmpty()
                        || c.name().toLowerCase(Locale.ROOT).contains(needle)
                        || c.series().toLowerCase(Locale.ROOT).contains(needle))
                .filter(c -> series == null || series.isBlank() || c.series().equalsIgnoreCase(series))
                .filter(c -> fuel == null || c.fuelType() == fuel)
                .filter(c -> minPrice == null || c.basePrice() >= minPrice)
                .filter(c -> maxPrice == null || c.basePrice() <= maxPrice)
                .filter(c -> minPower == null || c.powerHp() >= minPower);
        if (order != null) stream = stream.sorted(order);
        return stream.toList();
    }
}
