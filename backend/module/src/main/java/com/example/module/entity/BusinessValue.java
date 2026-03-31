package com.example.module.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "business_value")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BusinessValue {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(length = 1000)
    private String description;

    private String metricValue;
    private String metricHint;
}