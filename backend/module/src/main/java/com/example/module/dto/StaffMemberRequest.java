package com.example.module.dto;


import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class StaffMemberRequest {

    @NotBlank(message = "Staff name is required")
    private String name;

    @NotBlank(message = "Department is required")
    private String department;

    @NotBlank(message = "Shift is required")
    private String shift;

    @Pattern(regexp = "^[6-9]\\d{9}$", message = "Enter valid 10-digit phone")
    private String phone;

    @NotBlank(message = "Status is required")
    private String status;
}