import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product, CreateProductRequest, ProductCondition } from '../../model/product.model';

@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class ProductComponent implements OnInit {
  // Products list
  products: Product[] = [];
  
  // Selected product for editing
  selectedProduct: Product | null = null;
  
  // New product form data
  newProduct: CreateProductRequest = {
    auctionId: 1,
    productName: '',
    description: '',
    condition: ProductCondition.NEW,
    brand: '',
    model: '',
    weight: undefined,
    dimensions: '',
    images: []
  };
  
  // Product conditions enum for dropdown
  productConditions = Object.values(ProductCondition);
  
  // UI state
  showCreateForm = false;
  isLoading = false;

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true;
    // Mock data - replace with actual API call
    this.products = [
      {
        productId: 1,
        auctionId: 1,
        productName: 'iPhone 13 Pro Max',
        description: 'Brand new iPhone 13 Pro Max 256GB in Pacific Blue',
        condition: ProductCondition.NEW,
        brand: 'Apple',
        model: 'A2484',
        weight: 238,
        dimensions: '160.8 x 78.1 x 7.65 mm',
        images: ['iphone13pro1.jpg', 'iphone13pro2.jpg'],
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01')
      },
      {
        productId: 2,
        auctionId: 2,
        productName: 'MacBook Air M2',
        description: 'Excellent condition MacBook Air with M2 chip',
        condition: ProductCondition.VERY_GOOD,
        brand: 'Apple',
        model: 'MLY33LL/A',
        weight: 1240,
        dimensions: '304.1 x 215 x 11.3 mm',
        images: ['macbook1.jpg'],
        createdAt: new Date('2024-01-02'),
        updatedAt: new Date('2024-01-02')
      }
    ];
    this.isLoading = false;
  }

  createProduct() {
    if (this.isValidProduct(this.newProduct)) {
      const product: Product = {
        ...this.newProduct,
        productId: this.products.length + 1,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      this.products.push(product);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  editProduct(product: Product) {
    this.selectedProduct = { ...product };
  }

  updateProduct() {
    if (this.selectedProduct) {
      const index = this.products.findIndex(p => p.productId === this.selectedProduct!.productId);
      if (index !== -1) {
        this.products[index] = { 
          ...this.selectedProduct,
          updatedAt: new Date()
        };
        this.selectedProduct = null;
      }
    }
  }

  deleteProduct(productId: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.products = this.products.filter(p => p.productId !== productId);
    }
  }

  cancelEdit() {
    this.selectedProduct = null;
  }

  resetForm() {
    this.newProduct = {
      auctionId: 1,
      productName: '',
      description: '',
      condition: ProductCondition.NEW,
      brand: '',
      model: '',
      weight: undefined,
      dimensions: '',
      images: []
    };
  }

  private isValidProduct(product: CreateProductRequest): boolean {
    return product.productName.trim() !== '' && 
           product.description.trim() !== '';
  }

  getConditionColor(condition: ProductCondition): string {
    switch (condition) {
      case ProductCondition.NEW: return 'condition-new';
      case ProductCondition.LIKE_NEW: return 'condition-like-new';
      case ProductCondition.VERY_GOOD: return 'condition-very-good';
      case ProductCondition.GOOD: return 'condition-good';
      case ProductCondition.ACCEPTABLE: return 'condition-acceptable';
      case ProductCondition.POOR: return 'condition-poor';
      default: return 'condition-good';
    }
  }

  getConditionText(condition: ProductCondition): string {
    return condition.replace(/_/g, ' ');
  }
}
