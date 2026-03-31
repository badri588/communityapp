package com.example.module.entity;

 
 
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "resident_users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ResidentUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String flat;
    private String role;
    private String phone;

    private String status; // PENDING / APPROVED / REJECTED

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}