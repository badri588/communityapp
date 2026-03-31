package com.example.module.entity;

 
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "system_health_jobs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SystemHealthJob {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String jobName;
    private String scheduleTime;
    private String status;
}
