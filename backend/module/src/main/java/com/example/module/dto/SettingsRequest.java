package com.example.module.dto;

 
 
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class SettingsRequest {

    @NotBlank(message = "Admin name is required")
    private String adminName;

    @NotBlank(message = "Admin email is required")
    @Email(message = "Enter valid email")
    private String adminEmail;

    @Pattern(regexp = "^[6-9]\\d{9}$", message = "Enter valid 10-digit phone")
    private String supportPhone;

    @NotNull(message = "Session timeout required")
    @Min(value = 1, message = "Session timeout must be greater than 0")
    private Integer sessionTimeout;

    @NotNull
    private Boolean enablePush;

    @NotNull
    private Boolean enableEmailAlerts;

    @NotNull
    private Boolean biometricLogin;

    @NotNull
    private Boolean maintenanceMode;
}