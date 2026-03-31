package com.example.module.service;

 
 
import com.example.module.dto.ResidentUserRequest;
import com.example.module.entity.ResidentUser;
import com.example.module.repository.ResidentUserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class UserManagementService {

    private final ResidentUserRepository repository;
    private final AuditLogService auditLogService;

    public UserManagementService(ResidentUserRepository repository, AuditLogService auditLogService) {
        this.repository = repository;
        this.auditLogService = auditLogService;
    }

    public List<ResidentUser> getAll(String search) {
        if (search != null && !search.trim().isEmpty()) {
            return repository.findByNameContainingIgnoreCaseOrFlatContainingIgnoreCaseOrRoleContainingIgnoreCase(
                    search, search, search
            );
        }
        return repository.findAll();
    }

    public ResidentUser create(ResidentUserRequest request) {
        ResidentUser user = new ResidentUser();
        user.setName(request.getName());
        user.setFlat(request.getFlat());
        user.setRole(request.getRole());
        user.setPhone(request.getPhone());
        user.setStatus(
                request.getStatus() == null || request.getStatus().isBlank()
                        ? "PENDING"
                        : request.getStatus().toUpperCase()
        );
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());

        ResidentUser saved = repository.save(user);
        auditLogService.log("Resident added: " + saved.getName(), "INFO");
        return saved;
    }

    public ResidentUser update(Long id, ResidentUserRequest request) {
        ResidentUser user = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resident not found"));

        user.setName(request.getName());
        user.setFlat(request.getFlat());
        user.setRole(request.getRole());
        user.setPhone(request.getPhone());
        user.setStatus(request.getStatus().toUpperCase());
        user.setUpdatedAt(LocalDateTime.now());

        ResidentUser saved = repository.save(user);
        auditLogService.log("Resident updated: " + saved.getName(), "INFO");
        return saved;
    }

    public ResidentUser updateStatus(Long id, String status) {
        ResidentUser user = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resident not found"));

        user.setStatus(status.toUpperCase());
        user.setUpdatedAt(LocalDateTime.now());

        ResidentUser saved = repository.save(user);
        auditLogService.log("Resident status updated: " + saved.getName() + " -> " + saved.getStatus(), "INFO");
        return saved;
    }

    public void delete(Long id) {
        ResidentUser user = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resident not found"));

        repository.deleteById(id);
        auditLogService.log("Resident deleted: " + user.getName(), "WARNING");
    }
}