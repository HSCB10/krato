package com.krato.service;

import com.krato.dto.MovementRequest;
import com.krato.entity.Movement;
import com.krato.entity.Product;
import com.krato.entity.User;
import com.krato.enums.MovementType;
import com.krato.repository.MovementRepository;
import com.krato.repository.ProductRepository;
import com.krato.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MovementService {

    private final MovementRepository movementRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public List<Movement> getAll() {
        return movementRepository.findAllOrderByCreatedAtDesc();
    }

    public List<Movement> getByProduct(Long productId) {
        return movementRepository.findByProductIdOrderByCreatedAtDesc(productId);
    }

    @Transactional
    public Movement create(MovementRequest request, String userEmail) {
        Product product = productRepository.findById(request.getProductId())
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        int stockBefore = product.getStock();
        int stockAfter;

        if (request.getType() == MovementType.ENTRADA) {
            stockAfter = stockBefore + request.getQuantity();
        } else if (request.getType() == MovementType.SALIDA) {
            if (stockBefore < request.getQuantity()) {
                throw new RuntimeException("Stock insuficiente. Stock actual: " + stockBefore);
            }
            stockAfter = stockBefore - request.getQuantity();
        } else {
            stockAfter = request.getQuantity();
        }

        product.setStock(stockAfter);
        productRepository.save(product);

        Movement movement = Movement.builder()
            .product(product)
            .user(user)
            .type(request.getType())
            .quantity(request.getQuantity())
            .stockBefore(stockBefore)
            .stockAfter(stockAfter)
            .reason(request.getReason())
            .build();

        return movementRepository.save(movement);
    }
}
