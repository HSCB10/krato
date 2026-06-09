package com.krato.service;

import com.krato.dto.ProductRequest;
import com.krato.entity.Category;
import com.krato.entity.Product;
import com.krato.repository.CategoryRepository;
import com.krato.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public List<Product> getAll() {
        return productRepository.findByActiveTrue();
    }

    public Product getById(Long id) {
        return productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }

    public List<Product> search(String query) {
        return productRepository.searchByName(query);
    }

    public List<Product> getLowStock() {
        return productRepository.findLowStockProducts();
    }

    public List<Product> getByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }

    public Product create(ProductRequest request) {
        if (productRepository.existsBySku(request.getSku())) {
            throw new RuntimeException("Ya existe un producto con ese SKU");
        }
        Category category = categoryRepository.findById(request.getCategoryId())
            .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
        Product product = Product.builder()
            .name(request.getName())
            .description(request.getDescription())
            .sku(request.getSku())
            .price(request.getPrice())
            .stock(request.getStock())
            .minStock(request.getMinStock() != null ? request.getMinStock() : 5)
            .category(category)
            .active(true)
            .build();
        return productRepository.save(product);
    }

    public Product update(Long id, ProductRequest request) {
        Product product = getById(id);
        Category category = categoryRepository.findById(request.getCategoryId())
            .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setSku(request.getSku());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setMinStock(request.getMinStock() != null ? request.getMinStock() : 5);
        product.setCategory(category);
        return productRepository.save(product);
    }

    public void delete(Long id) {
        Product product = getById(id);
        product.setActive(false);
        productRepository.save(product);
    }
}
