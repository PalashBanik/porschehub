package com.porschehub.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "cars")
@Getter @Setter @NoArgsConstructor
public class Car {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 140)
    private String slug;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(nullable = false, length = 40)
    private String series;

    @Column(nullable = false, length = 80)
    private String variant;

    @Column(nullable = false)
    private Integer modelYear;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private FuelType fuelType;

    @Column(nullable = false, length = 40)
    private String bodyStyle;

    @Column(nullable = false)
    private Integer basePrice;

    @Column(nullable = false)
    private Integer powerHp;

    @Column(nullable = false)
    private Integer torqueNm;

    @Column(nullable = false)
    private Double zeroToHundred;

    @Column(nullable = false)
    private Integer topSpeedKmh;

    @Column(nullable = false, length = 20)
    private String drivetrain;

    @Column(nullable = false, length = 60)
    private String transmission;

    @Column(nullable = false)
    private Integer seats;

    private Integer rangeKm;

    @Column(length = 200)
    private String tagline;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 20)
    private String accentColor;

    @Column(length = 500)
    private String imageUrl;

    @Column(nullable = false)
    private boolean featured;
}
