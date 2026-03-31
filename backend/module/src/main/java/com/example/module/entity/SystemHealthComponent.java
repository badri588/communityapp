package com.example.module.entity;

 
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "system_health_components")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SystemHealthComponent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String componentName;
    private String componentLoad;
    private String componentStatus;
    private String color;
}
