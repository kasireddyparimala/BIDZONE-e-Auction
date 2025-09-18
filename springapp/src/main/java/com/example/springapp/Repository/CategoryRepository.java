package com.example.springapp.Repository;

import com.example.springapp.Model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    
    // Basic queries
    List<Category> findByIsActiveTrue();
    List<Category> findByParentCategoryId(Long parentId);
    List<Category> findByParentCategoryIsNull();
    Optional<Category> findByName(String name);
    List<Category> findByNameContainingIgnoreCase(String name);
    
    // JPQL Queries
    @Query("SELECT c FROM Category c WHERE c.name LIKE %:keyword% OR c.description LIKE %:keyword%")
    List<Category> findByKeywordInNameOrDescription(@Param("keyword") String keyword);
    
    @Query("SELECT c FROM Category c WHERE c.isActive = true AND c.parentCategory IS NULL")
    List<Category> findActiveRootCategories();
    
    @Query("SELECT c FROM Category c WHERE c.parentCategory.id = :parentId AND c.isActive = true")
    List<Category> findActiveSubCategoriesByParent(@Param("parentId") Long parentId);
    
    @Query("SELECT c FROM Category c WHERE c.id IN (SELECT DISTINCT p.category.id FROM Product p WHERE p.category IS NOT NULL)")
    List<Category> findCategoriesWithProducts();
    
    @Query("SELECT c FROM Category c WHERE c.id NOT IN (SELECT DISTINCT p.category.id FROM Product p WHERE p.category IS NOT NULL)")
    List<Category> findCategoriesWithoutProducts();
    
    @Query("SELECT c FROM Category c WHERE c.id IN (SELECT DISTINCT p.category.id FROM Product p WHERE p.seller.id = :sellerId)")
    List<Category> findCategoriesBySeller(@Param("sellerId") Long sellerId);
    
    @Query("SELECT c FROM Category c WHERE c.id IN (SELECT DISTINCT a.product.category.id FROM Auction a WHERE a.status = 'ACTIVE')")
    List<Category> findCategoriesWithActiveAuctions();
    
    @Query("SELECT COUNT(p) FROM Product p WHERE p.category.id = :categoryId")
    Long countProductsByCategory(@Param("categoryId") Long categoryId);
    
    @Query("SELECT c FROM Category c WHERE c.createdAt >= :startDate AND c.createdAt <= :endDate")
    List<Category> findCategoriesCreatedBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT c FROM Category c ORDER BY c.name ASC")
    List<Category> findCategoriesOrderByNameAsc();
    
    @Query("SELECT c FROM Category c WHERE c.parentCategory IS NULL ORDER BY c.name ASC")
    List<Category> findRootCategoriesOrderByNameAsc();
    
    @Query("SELECT c FROM Category c WHERE c.isActive = true ORDER BY c.name ASC")
    List<Category> findActiveCategoriesOrderByNameAsc();
    
    @Query("SELECT c FROM Category c WHERE c.id IN (SELECT DISTINCT p.category.id FROM Product p WHERE p.createdAt >= :date)")
    List<Category> findCategoriesWithRecentProducts(@Param("date") LocalDateTime date);
}
