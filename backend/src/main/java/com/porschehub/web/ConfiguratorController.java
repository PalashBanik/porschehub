package com.porschehub.web;

import com.porschehub.dto.Dtos.*;
import com.porschehub.service.ConfiguratorService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ConfiguratorController {
    private final ConfiguratorService configurator;

    public ConfiguratorController(ConfiguratorService configurator) {
        this.configurator = configurator;
    }

    @GetMapping("/config-options")
    public List<OptionDto> options() {
        return configurator.options();
    }

    @PostMapping("/configurator/estimate")
    public EstimateResponse estimate(@Valid @RequestBody EstimateRequest req) {
        return configurator.estimate(req);
    }
}
