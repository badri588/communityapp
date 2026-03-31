package com.example.module.dto;

 
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class StaffStatusRequest {

    @NotBlank(message = "Status is required")
    private String status; // PENDING / APPROVED / REJECTED
}
