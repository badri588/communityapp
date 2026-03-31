package com.example.module.service;

 
import com.example.module.dto.ApprovalActionRequest;
import com.example.module.dto.ApprovalRequestDto;
import com.example.module.entity.ApprovalRequest;
import com.example.module.repository.ApprovalRequestRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ApprovalRequestService {

    private final ApprovalRequestRepository repository;
    private final NotificationService notificationService;

    public ApprovalRequestService(
            ApprovalRequestRepository repository,
            NotificationService notificationService
    ) {
        this.repository = repository;
        this.notificationService = notificationService;
    }

    public ApprovalRequest createRequest(ApprovalRequestDto dto) {
        ApprovalRequest request = new ApprovalRequest();
        request.setRequestType(dto.getRequestType());
        request.setRequestedBy(dto.getRequestedBy());
        request.setTitle(dto.getTitle());
        request.setDescription(dto.getDescription());
        request.setStatus("PENDING");
        request.setCreatedAt(LocalDateTime.now());
        request.setUpdatedAt(LocalDateTime.now());

        ApprovalRequest saved = repository.save(request);

        notificationService.createNotification(
                "New request from " + dto.getRequestedBy() + ": " + dto.getTitle(),
                "NEW_REQUEST",
                saved.getId()
        );

        return saved;
    }

    public List<ApprovalRequest> getAllRequests() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    public List<ApprovalRequest> getUserRequests(String requestedBy) {
        return repository.findByRequestedByOrderByCreatedAtDesc(requestedBy);
    }

    public ApprovalRequest takeAction(Long id, ApprovalActionRequest actionRequest) {
        ApprovalRequest request = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        request.setStatus(actionRequest.getStatus().toUpperCase());
        request.setAdminRemarks(actionRequest.getAdminRemarks());
        request.setUpdatedAt(LocalDateTime.now());

        ApprovalRequest saved = repository.save(request);

        notificationService.createNotification(
                "Request #" + id + " was " + saved.getStatus(),
                "REQUEST_STATUS_UPDATED",
                saved.getId()
        );

        return saved;
    }
}
