package com.example.module.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class SocietyConfigRequest {

    @NotBlank(message = "Society name is required")
    private String societyName;

    @NotBlank(message = "Registration number is required")
    private String registrationNo;

    @NotBlank(message = "City/State is required")
    private String cityState;

    @NotBlank(message = "Contact Email is required")
    @Email(message = "Enter valid email")
    private String contactEmail;

    @Pattern(regexp = "^[6-9]\\d{9}$", message = "Enter valid 10-digit phone")
    private String phone;

    @NotBlank(message = "Operating hours required")
    private String operatingHours;

    @Pattern(
        regexp = "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][A-Z0-9]{3}$",
        message = "Enter valid GST number"
    )
    private String gstNumber;

    @NotBlank(message = "Tax rate is required")
    private String taxRate;

    @NotNull(message = "Dark mode value required")
    private Boolean darkMode;

    @NotNull(message = "Total units required")
    @Min(value = 0, message = "Total units must be 0 or more")
    private Integer totalUnits;

    @NotNull(message = "Holiday count required")
    @Min(value = 0, message = "Holiday count must be 0 or more")
    private Integer holidayCount;
}