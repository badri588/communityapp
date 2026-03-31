package com.example.module.dto;

 
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ResidentUserStatusRequest {

    @NotBlank(message = "Status is required")
    private String status; // APPROVED / REJECTED / PENDING
}
