package com.example.module.controller;

 
 
import com.example.module.dto.ApiResponse;
import com.example.module.dto.StaffMemberRequest;
import com.example.module.dto.StaffStatusRequest;
import com.example.module.entity.StaffMember;
import com.example.module.service.StaffManagementService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/staff")
@CrossOrigin(origins = "*")
public class StaffManagementController {

    private final StaffManagementService service;

    public StaffManagementController(StaffManagementService service) {
        this.service = service;
    }

    @GetMapping
    public List<StaffMember> getStaff(@RequestParam(required = false) String search) {
        return service.getAll(search);
    }

    @PostMapping
    public StaffMember create(@Valid @RequestBody StaffMemberRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public StaffMember update(@PathVariable Long id, @Valid @RequestBody StaffMemberRequest request) {
        return service.update(id, request);
    }

    @PutMapping("/{id}/status")
    public StaffMember updateStatus(@PathVariable Long id, @Valid @RequestBody StaffStatusRequest request) {
        return service.updateStatus(id, request.getStatus());
    }

    @DeleteMapping("/{id}")
    public ApiResponse delete(@PathVariable Long id) {
        service.delete(id);
        return new ApiResponse(true, "Staff member deleted successfully");
    }
}
