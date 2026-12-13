package com.porschehub.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "test_drive_requests")
@Getter @Setter @NoArgsConstructor
public class TestDriveRequest {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    @Column(nullable = false)
    private Long carId;

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, length = 190)
    private String email;

    @Column(length = 30)
    private String phone;

    @Column(nullable = false)
    private LocalDate preferredDate;

    @Column(length = 1000)
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TestDriveStatus status = TestDriveStatus.PENDING;

    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
