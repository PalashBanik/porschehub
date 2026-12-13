package com.porschehub.service;

import com.porschehub.domain.Car;
import com.porschehub.dto.Dtos.CarDto;
import com.porschehub.dto.Dtos.CarRequest;
import com.porschehub.repo.CarRepository;
import com.porschehub.web.ApiException;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Locale;
import java.util.stream.Collectors;

@Service
public class CarService {
    private final CarRepository repo;

    public CarService(CarRepository repo) {
        this.repo = repo;
    }

    /** The whole catalogue (about 20 cars). Cached in Redis or memory; filtering happens on the cached list. */
    @Cacheable("catalog")
    public ArrayList<CarDto> catalog() {
        return repo.findAll(Sort.by("series", "basePrice")).stream()
                .map(CarDto::from)
                .collect(Collectors.toCollection(ArrayList::new));
    }

    @Cacheable(value = "car", key = "#slug")
    public CarDto bySlug(String slug) {
        return repo.findBySlug(slug).map(CarDto::from)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Car not found: " + slug));
    }

    @CacheEvict(value = {"catalog", "car"}, allEntries = true)
    @Transactional
    public CarDto create(CarRequest r) {
        Car c = new Car();
        String slug = slugify(isBlank(r.slug()) ? r.name() : r.slug());
        if (repo.existsBySlug(slug)) {
            throw new ApiException(HttpStatus.CONFLICT, "A car with slug '" + slug + "' already exists");
        }
        c.setSlug(slug);
        apply(c, r);
        return CarDto.from(repo.save(c));
    }

    @CacheEvict(value = {"catalog", "car"}, allEntries = true)
    @Transactional
    public CarDto update(Long id, CarRequest r) {
        Car c = repo.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Car not found"));
        if (!isBlank(r.slug())) {
            String slug = slugify(r.slug());
            if (!slug.equals(c.getSlug())) {
                if (repo.existsBySlug(slug)) {
                    throw new ApiException(HttpStatus.CONFLICT, "A car with slug '" + slug + "' already exists");
                }
                c.setSlug(slug);
            }
        }
        apply(c, r);
        return CarDto.from(repo.save(c));
    }

    @CacheEvict(value = {"catalog", "car"}, allEntries = true)
    @Transactional
    public void delete(Long id) {
        if (!repo.existsById(id)) throw new ApiException(HttpStatus.NOT_FOUND, "Car not found");
        repo.deleteById(id);
    }

    public long count() {
        return repo.count();
    }

    private void apply(Car c, CarRequest r) {
        c.setName(r.name().trim());
        c.setSeries(r.series().trim());
        c.setVariant(r.variant().trim());
        c.setModelYear(r.modelYear());
        c.setFuelType(r.fuelType());
        c.setBodyStyle(r.bodyStyle().trim());
        c.setBasePrice(r.basePrice());
        c.setPowerHp(r.powerHp());
        c.setTorqueNm(r.torqueNm());
        c.setZeroToHundred(r.zeroToHundred());
        c.setTopSpeedKmh(r.topSpeedKmh());
        c.setDrivetrain(r.drivetrain().trim());
        c.setTransmission(r.transmission().trim());
        c.setSeats(r.seats());
        c.setRangeKm(r.rangeKm());
        c.setTagline(r.tagline());
        c.setDescription(r.description());
        c.setAccentColor(r.accentColor());
        c.setImageUrl(r.imageUrl());
        c.setFeatured(Boolean.TRUE.equals(r.featured()));
    }

    private static boolean isBlank(String s) {
        return s == null || s.isBlank();
    }

    static String slugify(String input) {
        String s = input.toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", "-").replaceAll("^-+|-+$", "");
        if (s.isEmpty()) throw new ApiException(HttpStatus.BAD_REQUEST, "Could not build a slug from that name");
        return s;
    }
}
