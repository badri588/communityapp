package com.example.module.controller;

import com.example.module.dto.SocietyConfigRequest;
import com.example.module.entity.SocietyConfig;
import com.example.module.service.SocietyConfigService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/society-config")
@CrossOrigin(origins = "*")
public class SocietyConfigController {

    private final SocietyConfigService service;

    public SocietyConfigController(SocietyConfigService service) {
        this.service = service;
    }

    @GetMapping
    public SocietyConfig getConfig() {
        return service.getConfig();
    }

    @PutMapping
    public SocietyConfig updateConfig(@Valid @RequestBody SocietyConfigRequest request) {
        return service.save(request);
    }
}