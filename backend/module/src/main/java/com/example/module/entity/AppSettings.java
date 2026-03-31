package com.example.module.entity;

 
 
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "app_settings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AppSettings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String adminName;
    private String adminEmail;
    private String supportPhone;
    private Integer sessionTimeout;
    private Boolean enablePush;
    private Boolean enableEmailAlerts;
    private Boolean biometricLogin;
    private Boolean maintenanceMode;
}