package com.example.module.repository;

 
 
import com.example.module.entity.StaffMember;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StaffMemberRepository extends JpaRepository<StaffMember, Long> {

    List<StaffMember> findByNameContainingIgnoreCaseOrDepartmentContainingIgnoreCaseOrShiftContainingIgnoreCase(
            String name, String department, String shift
    );
}
