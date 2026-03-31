package com.example.module.controller;

 
import com.example.module.dto.SettingsRequest;
import com.example.module.entity.AppSettings;
import com.example.module.service.SettingsService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
@CrossOrigin(origins = "*")
public class SettingsController {

    private final SettingsService service;

    public SettingsController(SettingsService service) {
        this.service = service;
    }

    @GetMapping
    public AppSettings getSettings() {
        return service.getSettings();
    }

    @PutMapping
    public AppSettings update(@Valid @RequestBody SettingsRequest request) {
        return service.save(request);
    }
}
