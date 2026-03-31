package com.example.module.dto;

 
 
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class ResidentUserRequest {

    @NotBlank(message = "Resident name is required")
    private String name;

    @NotBlank(message = "Flat is required")
    private String flat;

    @NotBlank(message = "Role is required")
    private String role;

    @Pattern(regexp = "^[6-9]\\d{9}$", message = "Enter valid 10-digit mobile number")
    private String phone;

    @NotBlank(message = "Status is required")
    private String status;
}
