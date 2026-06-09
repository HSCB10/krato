package com.krato.dto;

import com.krato.enums.MovementType;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class MovementRequest {
    @NotNull
    private Long productId;
    @NotNull
    private MovementType type;
    @NotNull @Positive
    private Integer quantity;
    private String reason;
}
