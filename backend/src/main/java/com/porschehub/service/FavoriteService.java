package com.porschehub.service;

import com.porschehub.domain.Favorite;
import com.porschehub.dto.Dtos.CarDto;
import com.porschehub.repo.CarRepository;
import com.porschehub.repo.FavoriteRepository;
import com.porschehub.web.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class FavoriteService {
    private final FavoriteRepository favorites;
    private final CarRepository cars;
    private final CarService carService;

    public FavoriteService(FavoriteRepository favorites, CarRepository cars, CarService carService) {
        this.favorites = favorites;
        this.cars = cars;
        this.carService = carService;
    }

    public List<Long> ids(Long userId) {
        return favorites.findByUserId(userId).stream().map(Favorite::getCarId).toList();
    }

    public List<CarDto> list(Long userId) {
        Set<Long> ids = favorites.findByUserId(userId).stream().map(Favorite::getCarId).collect(Collectors.toSet());
        return carService.catalog().stream().filter(c -> ids.contains(c.id())).toList();
    }

    @Transactional
    public void add(Long userId, Long carId) {
        if (!cars.existsById(carId)) throw new ApiException(HttpStatus.NOT_FOUND, "Car not found");
        if (!favorites.existsByUserIdAndCarId(userId, carId)) {
            favorites.save(new Favorite(userId, carId));
        }
    }

    @Transactional
    public void remove(Long userId, Long carId) {
        favorites.deleteByUserIdAndCarId(userId, carId);
    }
}
