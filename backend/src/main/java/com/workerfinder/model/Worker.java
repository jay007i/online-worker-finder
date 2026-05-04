package com.workerfinder.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;

@Entity
@Table(name = "workers")
@Data
@EqualsAndHashCode(callSuper = true)
@NoArgsConstructor
@AllArgsConstructor
public class Worker extends User {
    
    @ElementCollection
    private List<String> skills;
    
    @Column(columnDefinition = "TEXT")
    private String bio;
    
    private double hourlyRate;
    private double rating;
    private int reviewCount;
    private boolean available;
    private int experience;
    private int completedJobs;
    
    @ElementCollection
    private List<String> portfolio;
}
