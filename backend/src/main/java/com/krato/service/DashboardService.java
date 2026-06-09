package com.krato.service;

import com.krato.dto.DashboardStats;
import com.krato.enums.MovementType;
import com.krato.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;
    private final MovementRepository movementRepository;

    public DashboardStats getStats() {
        return new DashboardStats(
            productRepository.count(),
            categoryRepository.count(),
            userRepository.count(),
            (long) productRepository.findLowStockProducts().size(),
            movementRepository.count(),
            movementRepository.countByType(MovementType.ENTRADA),
            movementRepository.countByType(MovementType.SALIDA)
        );
    }
}
