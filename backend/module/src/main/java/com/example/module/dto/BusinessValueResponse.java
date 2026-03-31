package com.example.module.dto;

 
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BusinessValueResponse {
    private Long id;
    private String title;
    private String description;
    private String metricValue;
    private String metricHint;
}
