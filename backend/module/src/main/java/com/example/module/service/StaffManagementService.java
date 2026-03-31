package com.example.module.service;

 
 
import com.example.module.dto.StaffMemberRequest;
import com.example.module.entity.StaffMember;
import com.example.module.repository.StaffMemberRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class StaffManagementService {

    private final StaffMemberRepository repository;
    private final AuditLogService auditLogService;
    private final NotificationService notificationService;

    public StaffManagementService(
            StaffMemberRepository repository,
            AuditLogService auditLogService,
            NotificationService notificationService
    ) {
        this.repository = repository;
        this.auditLogService = auditLogService;
        this.notificationService = notificationService;
    }

    public List<StaffMember> getAll(String search) {
        if (search != null && !search.trim().isEmpty()) {
            return repository.findByNameContainingIgnoreCaseOrDepartmentContainingIgnoreCaseOrShiftContainingIgnoreCase(
                    search, search, search
            );
        }
        return repository.findAll();
    }

    public StaffMember create(StaffMemberRequest request) {
        StaffMember staff = new StaffMember();
        staff.setName(request.getName());
        staff.setDepartment(request.getDepartment());
        staff.setShift(request.getShift());
        staff.setPhone(request.getPhone());
        staff.setStatus("PENDING");
        staff.setCreatedAt(LocalDateTime.now());
        staff.setUpdatedAt(LocalDateTime.now());

        StaffMember saved = repository.save(staff);

        auditLogService.log("Staff added: " + saved.getName(), "INFO");
        notificationService.notifyAdmin("New staff request: " + saved.getName(), "STAFF_REQUEST");

        return saved;
    }

    public StaffMember update(Long id, StaffMemberRequest request) {
        StaffMember staff = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Staff not found"));

        staff.setName(request.getName());
        staff.setDepartment(request.getDepartment());
        staff.setShift(request.getShift());
        staff.setPhone(request.getPhone());
        staff.setStatus(request.getStatus().toUpperCase());
        staff.setUpdatedAt(LocalDateTime.now());

        StaffMember saved = repository.save(staff);
        auditLogService.log("Staff updated: " + saved.getName(), "INFO");
        return saved;
    }

    public StaffMember updateStatus(Long id, String status) {
        StaffMember staff = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Staff not found"));

        staff.setStatus(status.toUpperCase());
        staff.setUpdatedAt(LocalDateTime.now());

        StaffMember saved = repository.save(staff);

        auditLogService.log("Staff status updated: " + saved.getName() + " -> " + saved.getStatus(), "INFO");

        return saved;
    }

    public void delete(Long id) {
        StaffMember staff = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Staff not found"));

        repository.deleteById(id);
        auditLogService.log("Staff deleted: " + staff.getName(), "WARNING");
    }
}
