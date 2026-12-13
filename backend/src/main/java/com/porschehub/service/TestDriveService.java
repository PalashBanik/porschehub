package com.porschehub.service;

import com.porschehub.domain.Car;
import com.porschehub.domain.TestDriveRequest;
import com.porschehub.domain.TestDriveStatus;
import com.porschehub.dto.Dtos.*;
import com.porschehub.repo.CarRepository;
import com.porschehub.repo.TestDriveRepository;
import com.porschehub.security.AuthUser;
import com.porschehub.web.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class TestDriveService {
    private final TestDriveRepository repo;
    private final CarRepository cars;

    public TestDriveService(TestDriveRepository repo, CarRepository cars) {
        this.repo = repo;
        this.cars = cars;
    }

    public TestDriveDto create(TestDriveCreate req, AuthUser user) {
        Car car = cars.findById(req.carId()).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Car not found"));
        TestDriveRequest t = new TestDriveRequest();
        t.setUserId(user == null ? null : user.id());
        t.setCarId(car.getId());
        t.setFullName(req.fullName().trim());
        t.setEmail(req.email().trim());
        t.setPhone(req.phone());
        t.setPreferredDate(req.preferredDate());
        t.setMessage(req.message());
        return TestDriveDto.from(repo.save(t), car.getName());
    }

    public List<TestDriveDto> mine(Long userId) {
        return toDtos(repo.findByUserIdOrderByCreatedAtDesc(userId));
    }

    public List<TestDriveDto> all() {
        return toDtos(repo.findAllByOrderByCreatedAtDesc());
    }

    public TestDriveDto updateStatus(Long id, TestDriveStatus status) {
        TestDriveRequest t = repo.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Request not found"));
        t.setStatus(status);
        repo.save(t);
        return toDtos(List.of(t)).get(0);
    }

    public long total() { return repo.count(); }

    public long pending() { return repo.countByStatus(TestDriveStatus.PENDING); }

    private List<TestDriveDto> toDtos(List<TestDriveRequest> list) {
        Set<Long> carIds = list.stream().map(TestDriveRequest::getCarId).collect(Collectors.toSet());
        Map<Long, String> names = cars.findAllById(carIds).stream().collect(Collectors.toMap(Car::getId, Car::getName));
        return list.stream().map(t -> TestDriveDto.from(t, names.getOrDefault(t.getCarId(), "Unknown"))).toList();
    }
}
