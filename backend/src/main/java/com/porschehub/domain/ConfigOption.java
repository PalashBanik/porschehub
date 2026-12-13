package com.porschehub.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "config_options")
@Getter @Setter @NoArgsConstructor
public class ConfigOption {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private OptionType optionType;

    @Column(nullable = false, length = 80)
    private String name;

    @Column(nullable = false)
    private Integer priceDelta;

    @Column(length = 20)
    private String swatch;
}
