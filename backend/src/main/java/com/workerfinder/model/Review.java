package com.workerfinder.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "reviews")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Review {
    @Id
    private String id;
    
    private String customerId;
    private String customerName;
    private String workerId;
    private int rating;
    
    @Column(columnDefinition = "TEXT")
    private String comment;
    
    private String date;
}
