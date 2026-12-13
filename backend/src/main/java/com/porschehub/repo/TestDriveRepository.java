package com.porschehub.repo;

import com.porschehub.domain.TestDriveRequest;
import com.porschehub.domain.TestDriveStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TestDriveRepository extends JpaRepository<TestDriveRequest, Long> {
    List<TestDriveRequest> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<TestDriveRequest> findAllByOrderByCreatedAtDesc();
    long countByStatus(TestDriveStatus status);
}
