package com.example.module.service;

 
 
import com.example.module.dto.SystemHealthResponse;
import com.example.module.entity.SystemHealth;
import com.example.module.repository.SystemHealthComponentRepository;
import com.example.module.repository.SystemHealthJobRepository;
import com.example.module.repository.SystemHealthSummaryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SystemHealthService {

    private final SystemHealthSummaryRepository summaryRepository;
    private final SystemHealthComponentRepository componentRepository;
    private final SystemHealthJobRepository jobRepository;

    public SystemHealthService(
            SystemHealthSummaryRepository summaryRepository,
            SystemHealthComponentRepository componentRepository,
            SystemHealthJobRepository jobRepository
    ) {
        this.summaryRepository = summaryRepository;
        this.componentRepository = componentRepository;
        this.jobRepository = jobRepository;
    }

    public SystemHealthResponse getDashboard() {
        SystemHealth summary = summaryRepository.findAll().stream().findFirst()
                .orElse(new SystemHealth(null, "99.9%", "142ms", "68%", 218, null, null, null));

        List<SystemHealthResponse.ComponentItem> components = componentRepository.findAll().stream()
                .map(item -> new SystemHealthResponse.ComponentItem(
                        item.getId(),
                        item.getComponentName(),
                        item.getComponentLoad(),
                        item.getComponentStatus(),
                        item.getColor()
                ))
                .toList();

        List<SystemHealthResponse.JobItem> jobs = jobRepository.findAll().stream()
                .map(item -> new SystemHealthResponse.JobItem(
                        item.getId(),
                        item.getJobName(),
                        item.getScheduleTime(),
                        item.getStatus()
                ))
                .toList();

        return new SystemHealthResponse(
                new SystemHealthResponse.Summary(
                        summary.getUptime(),
                        summary.getApiResponse(),
                        summary.getStorageUsed(),
                        summary.getActiveUsers()
                ),
                components,
                jobs
        );
    }
}
