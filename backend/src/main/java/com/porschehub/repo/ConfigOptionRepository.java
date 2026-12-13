package com.porschehub.repo;

import com.porschehub.domain.ConfigOption;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ConfigOptionRepository extends JpaRepository<ConfigOption, Long> {
    List<ConfigOption> findAllByOrderByOptionTypeAscPriceDeltaAsc();
}
