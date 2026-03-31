package com.example.module.entity;

 
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "society_config")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SocietyConfig {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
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
