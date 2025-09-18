package com.example.springapp.Service;

import com.example.springapp.Model.Category;
import com.example.springapp.Repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CategoryService {
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    // Basic CRUD operations
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }
    
    public Optional<Category> getCategoryById(Long id) {
        return categoryRepository.findById(id);
    }
    
    public Category createCategory(Category category) {
        return categoryRepository.save(category);
    }
    
    public Category updateCategory(Long id, Category categoryDetails) {
        Optional<Category> categoryOptional = categoryRepository.findById(id);
        if (categoryOptional.isPresent()) {
            Category category = categoryOptional.get();
            category.setName(categoryDetails.getName());
            category.setDescription(categoryDetails.getDescription());
            category.setParentCategory(categoryDetails.getParentCategory());
            category.setIsActive(categoryDetails.getIsActive());
            return categoryRepository.save(category);
        }
        return null;
    }
    
    public boolean deleteCategory(Long id) {
        if (categoryRepository.existsById(id)) {
            categoryRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<Category> getActiveCategories() {
        return categoryRepository.findByIsActiveTrue();
    }
    
    public List<Category> getSubCategories(Long parentId) {
        return categoryRepository.findByParentCategoryId(parentId);
    }
    
    public List<Category> getRootCategories() {
        return categoryRepository.findByParentCategoryIsNull();
    }
    
    // Advanced JPQL-based methods
    public List<Category> searchCategoriesByKeyword(String keyword) {
        return categoryRepository.findByKeywordInNameOrDescription(keyword);
    }
    
    public List<Category> getActiveRootCategories() {
        return categoryRepository.findActiveRootCategories();
    }
    
    public List<Category> getActiveSubCategoriesByParent(Long parentId) {
        return categoryRepository.findActiveSubCategoriesByParent(parentId);
    }
    
    public List<Category> getCategoriesWithProducts() {
        return categoryRepository.findCategoriesWithProducts();
    }
    
    public List<Category> getCategoriesWithoutProducts() {
        return categoryRepository.findCategoriesWithoutProducts();
    }
    
    public List<Category> getCategoriesBySeller(Long sellerId) {
        return categoryRepository.findCategoriesBySeller(sellerId);
    }
    
    public List<Category> getCategoriesWithActiveAuctions() {
        return categoryRepository.findCategoriesWithActiveAuctions();
    }
    
    public Long getProductCountByCategory(Long categoryId) {
        return categoryRepository.countProductsByCategory(categoryId);
    }
    
    public List<Category> getCategoriesCreatedBetween(LocalDateTime startDate, LocalDateTime endDate) {
        return categoryRepository.findCategoriesCreatedBetween(startDate, endDate);
    }
    
    public List<Category> getCategoriesOrderByNameAsc() {
        return categoryRepository.findCategoriesOrderByNameAsc();
    }
    
    public List<Category> getRootCategoriesOrderByNameAsc() {
        return categoryRepository.findRootCategoriesOrderByNameAsc();
    }
    
    public List<Category> getActiveCategoriesOrderByNameAsc() {
        return categoryRepository.findActiveCategoriesOrderByNameAsc();
    }
    
    public List<Category> getCategoriesWithRecentProducts(LocalDateTime date) {
        return categoryRepository.findCategoriesWithRecentProducts(date);
    }
    
    // Business logic methods
    public List<Category> getPopularCategories() {
        return categoryRepository.findCategoriesWithProducts();
    }
    
    public List<Category> getEmptyCategories() {
        return categoryRepository.findCategoriesWithoutProducts();
    }
    
    public List<Category> getTrendingCategories() {
        LocalDateTime oneWeekAgo = LocalDateTime.now().minusWeeks(1);
        return categoryRepository.findCategoriesWithRecentProducts(oneWeekAgo);
    }
    
    public List<Category> getCategoryHierarchy() {
        return categoryRepository.findActiveRootCategories();
    }
    
    public Long getTotalCategoriesCount() {
        return categoryRepository.count();
    }
    
    public Long getActiveCategoriesCount() {
        return (long) categoryRepository.findByIsActiveTrue().size();
    }
}
