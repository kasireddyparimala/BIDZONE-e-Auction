package com.example.springapp.Service;

import com.example.springapp.Model.Product;
import com.example.springapp.Repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    // Basic CRUD operations
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }
    
    public Product createProduct(Product product) {
        return productRepository.save(product);
    }
    
    public Product updateProduct(Long id, Product productDetails) {
        Optional<Product> productOptional = productRepository.findById(id);
        if (productOptional.isPresent()) {
            Product product = productOptional.get();
            product.setName(productDetails.getName());
            product.setDescription(productDetails.getDescription());
            product.setStartingPrice(productDetails.getStartingPrice());
            product.setCurrentPrice(productDetails.getCurrentPrice());
            product.setImageUrl(productDetails.getImageUrl());
            product.setCondition(productDetails.getCondition());
            product.setCategory(productDetails.getCategory());
            product.setSeller(productDetails.getSeller());
            return productRepository.save(product);
        }
        return null;
    }
    
    public boolean deleteProduct(Long id) {
        if (productRepository.existsById(id)) {
            productRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }
    
    public List<Product> getProductsBySeller(Long sellerId) {
        return productRepository.findBySellerId(sellerId);
    }
    
    // Advanced JPQL-based methods
    public List<Product> searchProductsByKeyword(String keyword) {
        return productRepository.findByKeywordInNameOrDescription(keyword);
    }
    
    public List<Product> getProductsByPriceRange(BigDecimal minPrice, BigDecimal maxPrice) {
        return productRepository.findByPriceRange(minPrice, maxPrice);
    }
    
    public List<Product> getProductsByConditionAndMaxPrice(Product.ProductCondition condition, BigDecimal maxPrice) {
        return productRepository.findByConditionAndMaxPrice(condition, maxPrice);
    }
    
    public List<Product> getProductsBySellerAfterDate(Long sellerId, LocalDateTime startDate) {
        return productRepository.findProductsBySellerAfterDate(sellerId, startDate);
    }
    
    public List<Product> getProductsByCategoryAndMinPriceOrderByPrice(Long categoryId, BigDecimal minPrice) {
        return productRepository.findProductsByCategoryAndMinPriceOrderByPrice(categoryId, minPrice);
    }
    
    public List<Product> getProductsWithoutAuctions() {
        return productRepository.findProductsWithoutAuctions();
    }
    
    public List<Product> getProductsWithActiveAuctions() {
        return productRepository.findProductsWithActiveAuctions();
    }
    
    public List<Product> getSoldProductsBySeller(Long sellerId) {
        return productRepository.findSoldProductsBySeller(sellerId);
    }
    
    public List<Product> getProductsOrderByPriceDesc() {
        return productRepository.findProductsOrderByPriceDesc();
    }
    
    public List<Product> getRecentProducts(LocalDateTime date) {
        return productRepository.findRecentProducts(date);
    }
    
    public Long getProductCountBySeller(Long sellerId) {
        return productRepository.countProductsBySeller(sellerId);
    }
    
    public BigDecimal getAveragePriceByCategory(Long categoryId) {
        return productRepository.getAveragePriceByCategory(categoryId);
    }
    
    public List<Product> getProductsWithIncreasedPrice() {
        return productRepository.findProductsWithIncreasedPrice();
    }
    
    // Business logic methods
    public List<Product> getTrendingProducts() {
        LocalDateTime oneWeekAgo = LocalDateTime.now().minusWeeks(1);
        return productRepository.findRecentProducts(oneWeekAgo);
    }
    
    public List<Product> getExpensiveProducts(BigDecimal threshold) {
        return productRepository.findByPriceRange(threshold, new BigDecimal("999999.99"));
    }
    
    public List<Product> getAffordableProducts(BigDecimal threshold) {
        return productRepository.findByPriceRange(new BigDecimal("0.01"), threshold);
    }
    
    public List<Product> getNewProducts() {
        LocalDateTime oneDayAgo = LocalDateTime.now().minusDays(1);
        return productRepository.findRecentProducts(oneDayAgo);
    }
}
