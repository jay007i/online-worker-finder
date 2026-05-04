package com.workerfinder.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "inquiries")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Inquiry {
    @Id
    private String id;
    
    private String customerId;
    private String customerName;
    private String workerId;
    private String workerName;
    
    @Column(columnDefinition = "TEXT")
    private String message;
    
    private String status;
    private String date;
    private String skill;
}
