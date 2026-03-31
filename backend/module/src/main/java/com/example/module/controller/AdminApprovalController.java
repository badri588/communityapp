package com.example.module.controller;

 
import com.example.module.dto.ApprovalActionRequest;
import com.example.module.entity.ApprovalRequest;
import com.example.module.service.ApprovalRequestService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/requests")
@CrossOrigin(origins = "*")
public class AdminApprovalController {

    private final ApprovalRequestService service;

    public AdminApprovalController(ApprovalRequestService service) {
        this.service = service;
    }

    @PutMapping("/{id}/action")
    public ApprovalRequest takeAction(
            @PathVariable Long id,
            @Valid @RequestBody ApprovalActionRequest request
    ) {
        return service.takeAction(id, request);
    }
}
