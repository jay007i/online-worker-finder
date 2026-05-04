package com.workerfinder.config;

import com.workerfinder.model.Worker;
import com.workerfinder.model.Inquiry;
import com.workerfinder.model.Review;
import com.workerfinder.repository.WorkerRepository;
import com.workerfinder.repository.InquiryRepository;
import com.workerfinder.repository.ReviewRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;
import java.util.ArrayList;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner initDatabase(WorkerRepository workerRepository, 
                                   InquiryRepository inquiryRepository, 
                                   ReviewRepository reviewRepository) {
        return args -> {
            // Check if data already exists
            if(workerRepository.count() > 0) return;

            // Seed Workers
            Worker w1 = new Worker();
            w1.setId("w1");
            w1.setName("Rajesh Kumar");
            w1.setEmail("rajesh@email.com");
            w1.setPassword("pass123");
            w1.setRole("worker");
            w1.setPhone("+91 98765 43210");
            w1.setLocation("Mumbai");
            w1.setAvatar("bg-blue-500");
            w1.setJoinedDate("2024-01-15");
            w1.setSkills(Arrays.asList("Electrician", "AC Technician"));
            w1.setBio("Certified electrician with 12 years of experience in residential and commercial electrical work.");
            w1.setHourlyRate(500);
            w1.setRating(4.8);
            w1.setReviewCount(47);
            w1.setAvailable(true);
            w1.setExperience(12);
            w1.setCompletedJobs(234);
            w1.setPortfolio(new ArrayList<>());
            workerRepository.save(w1);
            
            Worker w2 = new Worker();
            w2.setId("w2");
            w2.setName("Suresh Patel");
            w2.setEmail("suresh@email.com");
            w2.setPassword("pass123");
            w2.setRole("worker");
            w2.setPhone("+91 98765 43211");
            w2.setLocation("Delhi");
            w2.setAvatar("bg-green-500");
            w2.setJoinedDate("2024-02-20");
            w2.setSkills(Arrays.asList("Plumber"));
            w2.setBio("Expert plumber specializing in pipe fitting, drain cleaning, water heater installation.");
            w2.setHourlyRate(450);
            w2.setRating(4.6);
            w2.setReviewCount(38);
            w2.setAvailable(true);
            w2.setExperience(8);
            w2.setCompletedJobs(189);
            w2.setPortfolio(new ArrayList<>());
            workerRepository.save(w2);

            // Seed Inquiry
            Inquiry i1 = new Inquiry("i1", "c1", "Arun Mehta", "w1", "Rajesh Kumar", 
                "Need urgent electrical repair for main switch board. Power fluctuation issue.", "completed", "2025-01-10", "Electrician");
            inquiryRepository.save(i1);

            // Seed Review
            Review r1 = new Review("r1", "c1", "Arun Mehta", "w1", 5, 
                "Excellent work! Rajesh fixed our electrical issue within an hour. Very professional and knowledgeable. Highly recommended!", "2025-01-11");
            reviewRepository.save(r1);

            System.out.println("Database seeded successfully.");
        };
    }
}
