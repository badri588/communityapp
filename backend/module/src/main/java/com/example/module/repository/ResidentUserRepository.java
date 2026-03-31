package com.example.module.repository;

 
 
import com.example.module.entity.ResidentUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ResidentUserRepository extends JpaRepository<ResidentUser, Long> {

    List<ResidentUser> findByNameContainingIgnoreCaseOrFlatContainingIgnoreCaseOrRoleContainingIgnoreCase(
            String name, String flat, String role
    );

    List<ResidentUser> findByStatusIgnoreCase(String status);
}
