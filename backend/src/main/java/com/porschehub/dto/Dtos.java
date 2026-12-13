package com.porschehub.dto;

import com.porschehub.domain.*;
import jakarta.validation.constraints.*;

import java.io.Serializable;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/** All request/response shapes in one place. Cached ones implement Serializable (needed for Redis). */
public final class Dtos {
    private Dtos() {}

    // ---------- cars ----------
    public record CarDto(Long id, String slug, String name, String series, String variant, Integer modelYear,
                         FuelType fuelType, String bodyStyle, Integer basePrice, Integer powerHp, Integer torqueNm,
                         Double zeroToHundred, Integer topSpeedKmh, String drivetrain, String transmission,
                         Integer seats, Integer rangeKm, String tagline, String description,
                         String accentColor, String imageUrl, boolean featured) implements Serializable {
        public static CarDto from(Car c) {
            return new CarDto(c.getId(), c.getSlug(), c.getName(), c.getSeries(), c.getVariant(), c.getModelYear(),
                    c.getFuelType(), c.getBodyStyle(), c.getBasePrice(), c.getPowerHp(), c.getTorqueNm(),
                    c.getZeroToHundred(), c.getTopSpeedKmh(), c.getDrivetrain(), c.getTransmission(),
                    c.getSeats(), c.getRangeKm(), c.getTagline(), c.getDescription(),
                    c.getAccentColor(), c.getImageUrl(), c.isFeatured());
        }
    }

    public record CarRequest(
            @NotBlank @Size(max = 120) String name,
            @Size(max = 140) String slug,
            @NotBlank @Size(max = 40) String series,
            @NotBlank @Size(max = 80) String variant,
            @NotNull @Min(1948) @Max(2100) Integer modelYear,
            @NotNull FuelType fuelType,
            @NotBlank @Size(max = 40) String bodyStyle,
            @NotNull @Positive Integer basePrice,
            @NotNull @Positive Integer powerHp,
            @NotNull @Positive Integer torqueNm,
            @NotNull @Positive Double zeroToHundred,
            @NotNull @Positive Integer topSpeedKmh,
            @NotBlank @Size(max = 20) String drivetrain,
            @NotBlank @Size(max = 60) String transmission,
            @NotNull @Min(1) @Max(9) Integer seats,
            @Positive Integer rangeKm,
            @Size(max = 200) String tagline,
            String description,
            @Size(max = 20) String accentColor,
            @Size(max = 500) String imageUrl,
            Boolean featured) {}

    // ---------- auth ----------
    public record RegisterRequest(
            @NotBlank @Email @Size(max = 190) String email,
            @NotBlank @Size(min = 8, max = 72, message = "must be 8-72 characters") String password,
            @NotBlank @Size(max = 80) String displayName) {}

    public record LoginRequest(@NotBlank @Email String email, @NotBlank String password) {}

    public record UserDto(Long id, String email, String displayName, Role role) {
        public static UserDto from(User u) {
            return new UserDto(u.getId(), u.getEmail(), u.getDisplayName(), u.getRole());
        }
    }

    public record AuthResponse(String token, UserDto user) {}

    // ---------- configurator ----------
    public record OptionDto(Long id, OptionType type, String name, int priceDelta, String swatch) implements Serializable {
        public static OptionDto from(ConfigOption o) {
            return new OptionDto(o.getId(), o.getOptionType(), o.getName(), o.getPriceDelta(), o.getSwatch());
        }
    }

    public record EstimateRequest(@NotNull Long carId, Long colorId, Long wheelsId, Long interiorId) {}

    public record EstimateLine(String label, int price) {}

    public record EstimateResponse(Long carId, String carName, int basePrice, List<EstimateLine> lines, int total) {}

    // ---------- test drives ----------
    public record TestDriveCreate(
            @NotNull Long carId,
            @NotBlank @Size(max = 100) String fullName,
            @NotBlank @Email @Size(max = 190) String email,
            @Size(max = 30) String phone,
            @NotNull @FutureOrPresent LocalDate preferredDate,
            @Size(max = 1000) String message) {}

    public record TestDriveDto(Long id, Long carId, String carName, String fullName, String email, String phone,
                               LocalDate preferredDate, String message, TestDriveStatus status,
                               LocalDateTime createdAt) {
        public static TestDriveDto from(TestDriveRequest t, String carName) {
            return new TestDriveDto(t.getId(), t.getCarId(), carName, t.getFullName(), t.getEmail(), t.getPhone(),
                    t.getPreferredDate(), t.getMessage(), t.getStatus(), t.getCreatedAt());
        }
    }

    public record StatusUpdate(@NotNull TestDriveStatus status) {}

    // ---------- history & admin ----------
    public record HistoryDto(Long id, int year, String title, String description) implements Serializable {
        public static HistoryDto from(HistoryEvent h) {
            return new HistoryDto(h.getId(), h.getEventYear(), h.getTitle(), h.getDescription());
        }
    }

    public record AdminStats(long cars, long users, long testDrivesTotal, long testDrivesPending) {}
}
