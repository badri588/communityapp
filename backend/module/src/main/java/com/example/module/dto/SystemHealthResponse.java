package com.example.module.dto;

 
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemHealthResponse {

    private Summary summary;
    private List<ComponentItem> components;
    private List<JobItem> jobs;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class Summary {
        private String uptime;
        private String apiResponse;
        private String storageUsed;
        private Integer activeUsers;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class ComponentItem {
        private Long id;
        private String componentName;
        private String componentLoad;
        private String componentStatus;
        private String color;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class JobItem {
        private Long id;
        private String jobName;
        private String scheduleTime;
        private String status;
    }
}
