package com.example.module.controller;

 
import com.example.module.dto.ApprovalRequestDto;
import com.example.module.entity.ApprovalRequest;
import com.example.module.service.ApprovalRequestService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class ApprovalRequestController {

    private final ApprovalRequestService service;

    public ApprovalRequestController(ApprovalRequestService service) {
        this.service = service;
    }

    @PostMapping
    public ApprovalRequest createRequest(@Valid @RequestBody ApprovalRequestDto dto) {
        return service.createRequest(dto);
    }

    @GetMapping
    public List<ApprovalRequest> getAllRequests() {
        return service.getAllRequests();
    }

    @GetMapping("/user/{requestedBy}")
    public List<ApprovalRequest> getUserRequests(@PathVariable String requestedBy) {
        return service.getUserRequests(requestedBy);
    }
}
