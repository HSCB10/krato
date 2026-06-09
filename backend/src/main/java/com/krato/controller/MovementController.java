package com.krato.controller;

import com.krato.dto.MovementRequest;
import com.krato.entity.Movement;
import com.krato.service.MovementService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/movements")
@RequiredArgsConstructor
public class MovementController {

    private final MovementService movementService;

    @GetMapping
    public ResponseEntity<List<Movement>> getAll() {
        return ResponseEntity.ok(movementService.getAll());
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<List<Movement>> getByProduct(@PathVariable Long productId) {
        return ResponseEntity.ok(movementService.getByProduct(productId));
    }

    @PostMapping
    public ResponseEntity<Movement> create(
        @Valid @RequestBody MovementRequest request,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        return ResponseEntity.ok(movementService.create(request, userDetails.getUsername()));
    }
}
