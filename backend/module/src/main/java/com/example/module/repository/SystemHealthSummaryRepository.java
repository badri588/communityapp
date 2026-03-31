package com.example.module.repository;

 
 
import com.example.module.entity.SystemHealth;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SystemHealthSummaryRepository extends JpaRepository<SystemHealth, Long> {
}
