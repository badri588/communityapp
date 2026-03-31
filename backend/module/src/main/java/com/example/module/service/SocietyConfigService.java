package com.example.module.service;

 
import com.example.module.dto.SocietyConfigRequest;
import com.example.module.entity.SocietyConfig;
import com.example.module.repository.SocietyConfigRepository;
import org.springframework.stereotype.Service;

@Service
public class SocietyConfigService {

    private final SocietyConfigRepository repository;
    private final AuditLogService auditLogService;

    public SocietyConfigService(SocietyConfigRepository repository, AuditLogService auditLogService) {
        this.repository = repository;
        this.auditLogService = auditLogService;
    }

    public SocietyConfig getConfig() {
        return repository.findAll().stream().findFirst().orElse(new SocietyConfig());
    }

    public SocietyConfig save(SocietyConfigRequest request) {
        SocietyConfig config = repository.findAll().stream().findFirst().orElse(new SocietyConfig());

        config.setSocietyName(request.getSocietyName());
        config.setRegistrationNo(request.getRegistrationNo());
        config.setCityState(request.getCityState());
        config.setContactEmail(request.getContactEmail());
        config.setPhone(request.getPhone());
        config.setOperatingHours(request.getOperatingHours());
        config.setGstNumber(request.getGstNumber().toUpperCase());
        config.setTaxRate(request.getTaxRate());
        config.setDarkMode(request.getDarkMode());
        config.setTotalUnits(request.getTotalUnits());
        config.setHolidayCount(request.getHolidayCount());

        SocietyConfig saved = repository.save(config);
        auditLogService.log("Society configuration updated", "INFO");
        return saved;
    }
}