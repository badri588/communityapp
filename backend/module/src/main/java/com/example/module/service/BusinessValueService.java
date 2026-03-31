package com.example.module.service;

 
 
import com.example.module.dto.BusinessValueRequest;
import com.example.module.dto.BusinessValueResponse;
import com.example.module.entity.BusinessValue;
import com.example.module.repository.BusinessValueRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BusinessValueService {

    private final BusinessValueRepository repository;

    public BusinessValueService(BusinessValueRepository repository) {
        this.repository = repository;
    }

    public List<BusinessValueResponse> getAll() {
        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public BusinessValueResponse create(BusinessValueRequest request) {
        BusinessValue entity = new BusinessValue();
        entity.setTitle(request.getTitle());
        entity.setDescription(request.getDescription());
        entity.setMetricValue(request.getMetricValue());
        entity.setMetricHint(request.getMetricHint());

        BusinessValue saved = repository.save(entity);
        return mapToResponse(saved);
    }

    public BusinessValueResponse update(Long id, BusinessValueRequest request) {
        BusinessValue entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Business value not found"));

        entity.setTitle(request.getTitle());
        entity.setDescription(request.getDescription());
        entity.setMetricValue(request.getMetricValue());
        entity.setMetricHint(request.getMetricHint());

        BusinessValue saved = repository.save(entity);
        return mapToResponse(saved);
    }

    public void delete(Long id) {
        BusinessValue entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Business value not found"));
        repository.delete(entity);
    }

    private BusinessValueResponse mapToResponse(BusinessValue entity) {
        return new BusinessValueResponse(
                entity.getId(),
                entity.getTitle(),
                entity.getDescription(),
                entity.getMetricValue(),
                entity.getMetricHint()
        );
    }
}
