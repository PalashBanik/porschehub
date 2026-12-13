package com.porschehub.web;

import com.porschehub.dto.Dtos.*;
import com.porschehub.repo.UserRepository;
import com.porschehub.service.CarService;
import com.porschehub.service.TestDriveService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Everything under /api/admin requires the ADMIN role (see SecurityConfig). */
@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final CarService cars;
    private final TestDriveService testDrives;
    private final UserRepository users;

    public AdminController(CarService cars, TestDriveService testDrives, UserRepository users) {
        this.cars = cars;
        this.testDrives = testDrives;
        this.users = users;
    }

    @GetMapping("/stats")
    public AdminStats stats() {
        return new AdminStats(cars.count(), users.count(), testDrives.total(), testDrives.pending());
    }

    @PostMapping("/cars")
    @ResponseStatus(HttpStatus.CREATED)
    public CarDto createCar(@Valid @RequestBody CarRequest req) {
        return cars.create(req);
    }

    @PutMapping("/cars/{id}")
    public CarDto updateCar(@PathVariable Long id, @Valid @RequestBody CarRequest req) {
        return cars.update(id, req);
    }

    @DeleteMapping("/cars/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCar(@PathVariable Long id) {
        cars.delete(id);
    }

    @GetMapping("/test-drives")
    public List<TestDriveDto> testDrives() {
        return testDrives.all();
    }

    @PatchMapping("/test-drives/{id}/status")
    public TestDriveDto updateStatus(@PathVariable Long id, @Valid @RequestBody StatusUpdate body) {
        return testDrives.updateStatus(id, body.status());
    }
}
