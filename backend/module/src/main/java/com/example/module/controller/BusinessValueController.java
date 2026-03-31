package com.example.module.controller;

 
 
import com.example.module.dto.BusinessValueRequest;
import com.example.module.dto.BusinessValueResponse;
import com.example.module.service.BusinessValueService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/business-value")
@CrossOrigin(origins = "*")
public class BusinessValueController {

    private final BusinessValueService service;

    public BusinessValueController(BusinessValueService service) {
        this.service = service;
    }

    @GetMapping
    public List<BusinessValueResponse> getAll() {
        return service.getAll();
    }

    @PostMapping
    public BusinessValueResponse create(@Valid @RequestBody BusinessValueRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public BusinessValueResponse update(
            @PathVariable Long id,
            @Valid @RequestBody BusinessValueRequest request
    ) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
