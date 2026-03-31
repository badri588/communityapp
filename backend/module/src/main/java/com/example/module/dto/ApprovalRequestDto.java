package com.example.module.dto;

 
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ApprovalRequestDto {

    @NotBlank
    private String requestType;

    @NotBlank
    private String requestedBy;

    @NotBlank
    private String title;

    @NotBlank
    private String description;
}
