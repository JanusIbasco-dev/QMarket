package com.qmarket;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class QMarketApplication {

    public static void main(String[] args) {
        SpringApplication.run(QMarketApplication.class, args);
    }
}
