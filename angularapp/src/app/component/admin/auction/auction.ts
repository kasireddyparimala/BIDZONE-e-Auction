import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auction, AuctionStatus, CreateAuctionRequest } from '../../model/auction.model';
import { Category } from '../../model/category.model';

@Component({
  selector: 'app-auction',
  imports: [CommonModule, FormsModule],
  templateUrl: './auction.html',
  styleUrl: './auction.css'
})
export class AuctionComponent implements OnInit {
  // Array to hold all auctions
  auctions: Auction[] = [];
  
  // Selected auction for editing
  selectedAuction: Auction | null = null;
  
  // New auction form data
  newAuction: CreateAuctionRequest = {
    title: '',
    description: '',
    startingPrice: 0,
    startDate: new Date(),
    endDate: new Date(),
    categoryId: 0,
    sellerId: 1 // This would come from authenticated user
  };
  
  // Available categories
  categories: Category[] = [];
  
  // UI state
  showCreateForm = false;
  isLoading = false;

  ngOnInit() {
    this.loadAuctions();
    this.loadCategories();
  }

  loadAuctions() {
    this.isLoading = true;
    // This would typically call a service to fetch from backend
    // For now, using mock data
    this.auctions = [
      {
        id: 1,
        title: 'iPhone 13 Pro',
        description: 'Brand new iPhone 13 Pro 256GB',
        startingPrice: 800,
        currentBid: 950,
        reservePrice: 1000,
        endTime: new Date('2024-01-15'),
        status: AuctionStatus.ACTIVE,
        categoryId: 1,
        sellerId: 1,
        images: ['iphone13.jpg'],
        condition: 'EXCELLENT',
        location: 'New York, NY',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01')
      },
      {
        id: 2,
        title: 'MacBook Air M2',
        description: 'Excellent condition MacBook Air',
        startingPrice: 1000,
        currentBid: 1200,
        reservePrice: 1300,
        endTime: new Date('2024-01-20'),
        status: AuctionStatus.ACTIVE,
        categoryId: 2,
        sellerId: 2,
        images: ['macbook.jpg'],
        condition: 'GOOD',
        location: 'Los Angeles, CA',
        createdAt: new Date('2024-01-05'),
        updatedAt: new Date('2024-01-05')
      }
    ];
    this.isLoading = false;
  }

  loadCategories() {
    // Mock categories data
    this.categories = [
      { categoryId: 1, categoryName: 'Electronics', isActive: true },
      { categoryId: 2, categoryName: 'Computers', isActive: true },
      { categoryId: 3, categoryName: 'Phones', isActive: true }
    ];
  }

  createAuction() {
    if (this.isValidAuction(this.newAuction)) {
      // This would call your backend API
      const auction: Auction = {
        ...this.newAuction,
        id: this.auctions.length + 1,
        currentBid: this.newAuction.startingPrice,
        reservePrice: this.newAuction.startingPrice * 1.2,
        endTime: this.newAuction.endDate,
        status: AuctionStatus.ACTIVE,
        images: [],
        condition: 'GOOD',
        location: 'Unknown',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      this.auctions.push(auction);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  editAuction(auction: Auction) {
    this.selectedAuction = { ...auction };
  }

  updateAuction() {
    if (this.selectedAuction) {
      const index = this.auctions.findIndex(a => a.id === this.selectedAuction!.id);
      if (index !== -1) {
        this.auctions[index] = { ...this.selectedAuction };
        this.selectedAuction = null;
      }
    }
  }

  deleteAuction(auctionId: number) {
    if (confirm('Are you sure you want to delete this auction?')) {
      this.auctions = this.auctions.filter(a => a.id !== auctionId);
    }
  }

  cancelEdit() {
    this.selectedAuction = null;
  }

  resetForm() {
    this.newAuction = {
      title: '',
      description: '',
      startingPrice: 0,
      startDate: new Date(),
      endDate: new Date(),
      categoryId: 0,
      sellerId: 1
    };
  }

  private isValidAuction(auction: CreateAuctionRequest): boolean {
    return auction.title.trim() !== '' && 
           auction.description.trim() !== '' && 
           auction.startingPrice > 0 &&
           auction.categoryId > 0 &&
           auction.endDate > auction.startDate;
  }

  getCategoryName(categoryId: number): string {
    const category = this.categories.find(c => c.categoryId === categoryId);
    return category ? category.categoryName : 'Unknown';
  }
}
