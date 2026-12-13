package com.porschehub.repo;

import com.porschehub.domain.Car;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CarRepository extends JpaRepository<Car, Long> {
    Optional<Car> findBySlug(String slug);
    boolean existsBySlug(String slug);
}
