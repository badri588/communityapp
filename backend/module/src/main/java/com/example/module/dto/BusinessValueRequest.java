package com.example.module.dto;

 
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class BusinessValueRequest {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @NotBlank(message = "Metric value is required")
    private String metricValue;

    @NotBlank(message = "Metric hint is required")
    private String metricHint;
}
