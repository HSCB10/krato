package com.krato.repository;

import com.krato.entity.Movement;
import com.krato.enums.MovementType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface MovementRepository extends JpaRepository<Movement, Long> {
    List<Movement> findByProductIdOrderByCreatedAtDesc(Long productId);
    List<Movement> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Movement> findByTypeOrderByCreatedAtDesc(MovementType type);

    @Query("SELECT m FROM Movement m ORDER BY m.createdAt DESC")
    List<Movement> findAllOrderByCreatedAtDesc();

    @Query("SELECT COUNT(m) FROM Movement m WHERE m.type = :type")
    Long countByType(MovementType type);
}
