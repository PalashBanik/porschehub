package com.porschehub.web;

import com.porschehub.domain.FuelType;
import com.porschehub.dto.Dtos.CarDto;
import com.porschehub.service.CarSearch;
import com.porschehub.service.CarService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cars")
public class CarController {
    private final CarService cars;

    public CarController(CarService cars) {
        this.cars = cars;
    }

    /** Example: /api/cars?series=911&fuel=HYBRID&minPower=400&sort=price_asc */
    @GetMapping
    public List<CarDto> list(@RequestParam(required = false) String q,
                             @RequestParam(required = false) String series,
                             @RequestParam(required = false) FuelType fuel,
                             @RequestParam(required = false) Integer minPrice,
                             @RequestParam(required = false) Integer maxPrice,
                             @RequestParam(required = false) Integer minPower,
                             @RequestParam(required = false) String sort) {
        return CarSearch.filter(cars.catalog(), q, series, fuel, minPrice, maxPrice, minPower, sort);
    }

    /** Distinct series names, for filter chips. */
    @GetMapping("/series")
    public List<String> series() {
        return cars.catalog().stream().map(CarDto::series).distinct().sorted().toList();
    }

    /** Example: /api/cars/compare?slugs=911-gt3,911-turbo-s */
    @GetMapping("/compare")
    public List<CarDto> compare(@RequestParam List<String> slugs) {
        if (slugs.size() < 2 || slugs.size() > 3) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Provide 2 or 3 slugs to compare");
        }
        return slugs.stream().map(cars::bySlug).toList();
    }

    @GetMapping("/{slug}")
    public CarDto get(@PathVariable String slug) {
        return cars.bySlug(slug);
    }
}
