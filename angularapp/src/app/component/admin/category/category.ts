import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Category, CreateCategoryRequest } from '../../model/category.model';

@Component({
  selector: 'app-category',
  imports: [CommonModule, FormsModule],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class CategoryComponent implements OnInit {
  // Categories list
  categories: Category[] = [];
  
  // Selected category for editing
  selectedCategory: Category | null = null;
  
  // New category form data
  newCategory: CreateCategoryRequest = {
    categoryName: '',
    description: ''
  };
  
  // UI state
  showCreateForm = false;
  isLoading = false;

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.isLoading = true;
    // Mock data - replace with actual API call
    this.categories = [
      {
        categoryId: 1,
        categoryName: 'Electronics',
        description: 'Electronic devices and gadgets',
        isActive: true,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01')
      },
      {
        categoryId: 2,
        categoryName: 'Computers',
        description: 'Laptops, desktops, and computer accessories',
        isActive: true,
        createdAt: new Date('2024-01-02'),
        updatedAt: new Date('2024-01-02')
      },
      {
        categoryId: 3,
        categoryName: 'Phones',
        description: 'Mobile phones and accessories',
        isActive: true,
        createdAt: new Date('2024-01-03'),
        updatedAt: new Date('2024-01-03')
      },
      {
        categoryId: 4,
        categoryName: 'Books',
        description: 'Books and educational materials',
        isActive: false,
        createdAt: new Date('2024-01-04'),
        updatedAt: new Date('2024-01-04')
      }
    ];
    this.isLoading = false;
  }

  createCategory() {
    if (this.isValidCategory(this.newCategory)) {
      const category: Category = {
        ...this.newCategory,
        categoryId: this.categories.length + 1,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      this.categories.push(category);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  editCategory(category: Category) {
    this.selectedCategory = { ...category };
  }

  updateCategory() {
    if (this.selectedCategory) {
      const index = this.categories.findIndex(c => c.categoryId === this.selectedCategory!.categoryId);
      if (index !== -1) {
        this.categories[index] = { 
          ...this.selectedCategory,
          updatedAt: new Date()
        };
        this.selectedCategory = null;
      }
    }
  }

  deleteCategory(categoryId: number) {
    if (confirm('Are you sure you want to delete this category?')) {
      this.categories = this.categories.filter(c => c.categoryId !== categoryId);
    }
  }

  toggleCategoryStatus(category: Category) {
    category.isActive = !category.isActive;
    category.updatedAt = new Date();
  }

  cancelEdit() {
    this.selectedCategory = null;
  }

  resetForm() {
    this.newCategory = {
      categoryName: '',
      description: ''
    };
  }

  private isValidCategory(category: CreateCategoryRequest): boolean {
    return category.categoryName.trim() !== '';
  }

  getStatusColor(isActive: boolean): string {
    return isActive ? 'status-active' : 'status-inactive';
  }

  getActiveCount(): number {
    return this.categories.filter(c => c.isActive).length;
  }

  getInactiveCount(): number {
    return this.categories.filter(c => !c.isActive).length;
  }
}
