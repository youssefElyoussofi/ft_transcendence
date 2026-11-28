package com.reddrop.reddrop;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class ReddropApplication {

    public static void main(String[] args) {
        SpringApplication.run(ReddropApplication.class, args);
    }

}
