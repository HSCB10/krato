package com.krato.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardStats {
    private Long totalProducts;
    private Long totalCategories;
    private Long totalUsers;
    private Long lowStockProducts;
    private Long totalMovements;
    private Long totalEntradas;
    private Long totalSalidas;
}
