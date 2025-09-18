package com.example.springapp.Repository;

import com.example.springapp.Model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    // Basic queries
    List<Product> findByCategoryId(Long categoryId);
    List<Product> findBySellerId(Long sellerId);
    List<Product> findByCondition(Product.ProductCondition condition);
    List<Product> findByNameContainingIgnoreCase(String name);
    
    // JPQL Queries
    @Query("SELECT p FROM Product p WHERE p.name LIKE %:keyword% OR p.description LIKE %:keyword%")
    List<Product> findByKeywordInNameOrDescription(@Param("keyword") String keyword);
    
    @Query("SELECT p FROM Product p WHERE p.currentPrice BETWEEN :minPrice AND :maxPrice")
    List<Product> findByPriceRange(@Param("minPrice") BigDecimal minPrice, @Param("maxPrice") BigDecimal maxPrice);
    
    @Query("SELECT p FROM Product p WHERE p.condition = :condition AND p.currentPrice <= :maxPrice")
    List<Product> findByConditionAndMaxPrice(@Param("condition") Product.ProductCondition condition, @Param("maxPrice") BigDecimal maxPrice);
    
    @Query("SELECT p FROM Product p WHERE p.seller.id = :sellerId AND p.createdAt >= :startDate")
    List<Product> findProductsBySellerAfterDate(@Param("sellerId") Long sellerId, @Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT p FROM Product p WHERE p.category.id = :categoryId AND p.currentPrice >= :minPrice ORDER BY p.currentPrice ASC")
    List<Product> findProductsByCategoryAndMinPriceOrderByPrice(@Param("categoryId") Long categoryId, @Param("minPrice") BigDecimal minPrice);
    
    @Query("SELECT p FROM Product p WHERE p.id NOT IN (SELECT a.product.id FROM Auction a WHERE a.product IS NOT NULL)")
    List<Product> findProductsWithoutAuctions();
    
    @Query("SELECT p FROM Product p WHERE p.id IN (SELECT a.product.id FROM Auction a WHERE a.status = 'ACTIVE')")
    List<Product> findProductsWithActiveAuctions();
    
    @Query("SELECT p FROM Product p WHERE p.seller.id = :sellerId AND p.id IN (SELECT a.product.id FROM Auction a WHERE a.status = 'ENDED')")
    List<Product> findSoldProductsBySeller(@Param("sellerId") Long sellerId);
    
    @Query("SELECT p FROM Product p ORDER BY p.currentPrice DESC")
    List<Product> findProductsOrderByPriceDesc();
    
    @Query("SELECT p FROM Product p WHERE p.createdAt >= :date ORDER BY p.createdAt DESC")
    List<Product> findRecentProducts(@Param("date") LocalDateTime date);
    
    @Query("SELECT COUNT(p) FROM Product p WHERE p.seller.id = :sellerId")
    Long countProductsBySeller(@Param("sellerId") Long sellerId);
    
    @Query("SELECT AVG(p.currentPrice) FROM Product p WHERE p.category.id = :categoryId")
    BigDecimal getAveragePriceByCategory(@Param("categoryId") Long categoryId);
    
    @Query("SELECT p FROM Product p WHERE p.currentPrice > p.startingPrice")
    List<Product> findProductsWithIncreasedPrice();
}
