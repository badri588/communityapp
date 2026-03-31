package com.example.module.dto;

 
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SocietyConfigResponse {
    private Long id;
    private String societyName;
    private String registrationNo;
    private String cityState;
    private String contactEmail;
    private String phone;
    private String operatingHours;
    private String gstNumber;
    private String taxRate;
    private Boolean darkMode;
    private Integer totalUnits;
    private Integer holidayCount;
}
