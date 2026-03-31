package com.example.module.dto;

 
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ApprovalActionRequest {

    @NotBlank
    private String status; // APPROVED / REJECTED

    private String adminRemarks;
}
