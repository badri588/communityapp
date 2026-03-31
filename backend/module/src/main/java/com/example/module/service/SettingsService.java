package com.example.module.service;

 
 
import com.example.module.dto.SettingsRequest;
import com.example.module.entity.AppSettings;
import com.example.module.repository.AppSettingsRepository;
import org.springframework.stereotype.Service;

@Service
public class SettingsService {

    private final AppSettingsRepository repository;
    private final AuditLogService auditLogService;

    public SettingsService(AppSettingsRepository repository, AuditLogService auditLogService) {
        this.repository = repository;
        this.auditLogService = auditLogService;
    }

    public AppSettings getSettings() {
        return repository.findAll().stream().findFirst().orElse(new AppSettings());
    }

    public AppSettings save(SettingsRequest request) {
        AppSettings settings = repository.findAll().stream().findFirst().orElse(new AppSettings());
        settings.setAdminName(request.getAdminName());
        settings.setAdminEmail(request.getAdminEmail());
        settings.setSupportPhone(request.getSupportPhone());
        settings.setSessionTimeout(request.getSessionTimeout());
        settings.setEnablePush(request.getEnablePush());
        settings.setEnableEmailAlerts(request.getEnableEmailAlerts());
        settings.setBiometricLogin(request.getBiometricLogin());
        settings.setMaintenanceMode(request.getMaintenanceMode());

        AppSettings saved = repository.save(settings);
        auditLogService.log("Settings updated", "INFO");
        return saved;
    }
}
