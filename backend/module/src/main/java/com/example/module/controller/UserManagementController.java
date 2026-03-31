package com.example.module.controller;

 
 
import com.example.module.dto.ApiResponse;
import com.example.module.dto.ResidentUserRequest;
import com.example.module.dto.ResidentUserStatusRequest;
import com.example.module.entity.ResidentUser;
import com.example.module.service.UserManagementService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserManagementController {

    private final UserManagementService service;

    public UserManagementController(UserManagementService service) {
        this.service = service;
    }

    @GetMapping
    public List<ResidentUser> getUsers(@RequestParam(required = false) String search) {
        return service.getAll(search);
    }

    @PostMapping
    public ResidentUser create(@Valid @RequestBody ResidentUserRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public ResidentUser update(@PathVariable Long id, @Valid @RequestBody ResidentUserRequest request) {
        return service.update(id, request);
    }

    @PutMapping("/{id}/status")
    public ResidentUser updateStatus(@PathVariable Long id, @Valid @RequestBody ResidentUserStatusRequest request) {
        return service.updateStatus(id, request.getStatus());
    }

    @DeleteMapping("/{id}")
    public ApiResponse delete(@PathVariable Long id) {
        service.delete(id);
        return new ApiResponse(true, "Resident deleted successfully");
    }
}
