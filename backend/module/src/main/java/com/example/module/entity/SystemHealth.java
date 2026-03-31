package com.example.module.entity;

 
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "system_health")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SystemHealth {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String uptime;
    private String apiResponse;
    private String storageUsed;
    private Integer activeUsers;
    private String componentName;
    private String componentLoad;
    private String componentStatus;
}
