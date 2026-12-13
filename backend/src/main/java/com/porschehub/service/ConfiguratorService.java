package com.porschehub.service;

import com.porschehub.domain.Car;
import com.porschehub.domain.ConfigOption;
import com.porschehub.domain.OptionType;
import com.porschehub.dto.Dtos.*;
import com.porschehub.repo.CarRepository;
import com.porschehub.repo.ConfigOptionRepository;
import com.porschehub.web.ApiException;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ConfiguratorService {
    private final CarRepository cars;
    private final ConfigOptionRepository options;

    public ConfiguratorService(CarRepository cars, ConfigOptionRepository options) {
        this.cars = cars;
        this.options = options;
    }

    @Cacheable("options")
    public ArrayList<OptionDto> options() {
        return options.findAllByOrderByOptionTypeAscPriceDeltaAsc().stream()
                .map(OptionDto::from)
                .collect(Collectors.toCollection(ArrayList::new));
    }

    public EstimateResponse estimate(EstimateRequest req) {
        Car car = cars.findById(req.carId()).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Car not found"));
        List<EstimateLine> lines = new ArrayList<>();
        int total = car.getBasePrice();
        total += addLine(lines, req.colorId(), OptionType.COLOR, "Paint");
        total += addLine(lines, req.wheelsId(), OptionType.WHEELS, "Wheels");
        total += addLine(lines, req.interiorId(), OptionType.INTERIOR, "Interior");
        return new EstimateResponse(car.getId(), car.getName(), car.getBasePrice(), lines, total);
    }

    private int addLine(List<EstimateLine> lines, Long optionId, OptionType expected, String label) {
        if (optionId == null) return 0;
        ConfigOption o = options.findById(optionId)
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "Unknown option id " + optionId));
        if (o.getOptionType() != expected) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Option " + optionId + " is not a " + expected.name().toLowerCase());
        }
        lines.add(new EstimateLine(label + ": " + o.getName(), o.getPriceDelta()));
        return o.getPriceDelta();
    }
}
