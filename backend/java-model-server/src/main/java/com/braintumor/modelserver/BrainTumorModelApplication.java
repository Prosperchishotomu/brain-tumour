package com.braintumor.modelserver;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = {"com.braintumor.modelserver"})
public class BrainTumorModelApplication {

    public static void main(String[] args) {
        SpringApplication.run(BrainTumorModelApplication.class, args);
    }
}
