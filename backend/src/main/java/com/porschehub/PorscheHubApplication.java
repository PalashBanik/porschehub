package com.porschehub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class PorscheHubApplication {
    public static void main(String[] args) {
        SpringApplication.run(PorscheHubApplication.class, args);
    }
}
