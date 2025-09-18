import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Review, CreateReviewRequest, ReviewType } from '../../model/review.model';

@Component({
  selector: 'app-review',
  imports: [CommonModule, FormsModule],
  templateUrl: './review.html',
  styleUrl: './review.css'
})
export class ReviewComponent implements OnInit {
  // Reviews list
  reviews: Review[] = [];
  
  // Selected review for editing
  selectedReview: Review | null = null;
  
  // New review form data
  newReview: CreateReviewRequest = {
    reviewerId: 1,
    revieweeId: 2,
    auctionId: 1,
    rating: 5,
    comment: '',
    reviewType: ReviewType.SELLER_REVIEW
  };
  
  // Review type options
  reviewTypeOptions = Object.values(ReviewType);
  
  // UI state
  showCreateForm = false;
  isLoading = false;
  filterType: ReviewType | 'ALL' = 'ALL';
  filterRating: number | 'ALL' = 'ALL';

  ngOnInit() {
    this.loadReviews();
  }

  loadReviews() {
    this.isLoading = true;
    // Mock data - replace with actual API call
    this.reviews = [
      {
        reviewId: 1,
        reviewerId: 2,
        revieweeId: 1,
        auctionId: 1,
        rating: 5,
        comment: 'Excellent seller! Item was exactly as described and shipped quickly.',
        reviewType: ReviewType.SELLER_REVIEW,
        createdAt: new Date('2024-01-10T18:00:00')
      },
      {
        reviewId: 2,
        reviewerId: 1,
        revieweeId: 2,
        auctionId: 1,
        rating: 4,
        comment: 'Quick payment and good communication. Recommended buyer!',
        reviewType: ReviewType.BUYER_REVIEW,
        createdAt: new Date('2024-01-10T19:30:00')
      },
      {
        reviewId: 3,
        reviewerId: 3,
        revieweeId: 1,
        auctionId: 2,
        rating: 3,
        comment: 'Item condition was slightly worse than described, but shipping was fast.',
        reviewType: ReviewType.SELLER_REVIEW,
        createdAt: new Date('2024-01-11T12:15:00')
      },
      {
        reviewId: 4,
        reviewerId: 4,
        revieweeId: 3,
        auctionId: 3,
        rating: 2,
        comment: 'Payment was delayed and communication was poor.',
        reviewType: ReviewType.BUYER_REVIEW,
        createdAt: new Date('2024-01-09T16:45:00')
      }
    ];
    this.isLoading = false;
  }

  createReview() {
    if (this.isValidReview(this.newReview)) {
      const review: Review = {
        ...this.newReview,
        reviewId: this.reviews.length + 1,
        createdAt: new Date()
      };
      
      this.reviews.push(review);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  editReview(review: Review) {
    this.selectedReview = { ...review };
  }

  updateReview() {
    if (this.selectedReview) {
      const index = this.reviews.findIndex(r => r.reviewId === this.selectedReview!.reviewId);
      if (index !== -1) {
        this.reviews[index] = { ...this.selectedReview };
        this.selectedReview = null;
      }
    }
  }

  deleteReview(reviewId: number) {
    if (confirm('Are you sure you want to delete this review?')) {
      this.reviews = this.reviews.filter(r => r.reviewId !== reviewId);
    }
  }

  cancelEdit() {
    this.selectedReview = null;
  }

  resetForm() {
    this.newReview = {
      reviewerId: 1,
      revieweeId: 2,
      auctionId: 1,
      rating: 5,
      comment: '',
      reviewType: ReviewType.SELLER_REVIEW
    };
  }

  private isValidReview(review: CreateReviewRequest): boolean {
    return review.rating >= 1 && review.rating <= 5 && 
           (review.comment || '').trim().length > 0 && 
           review.reviewerId > 0 && 
           review.revieweeId > 0 &&
           review.auctionId > 0;
  }

  // Filtering
  get filteredReviews(): Review[] {
    let filtered = this.reviews;
    
    if (this.filterType !== 'ALL') {
      filtered = filtered.filter(r => r.reviewType === this.filterType);
    }
    
    if (this.filterRating !== 'ALL') {
      filtered = filtered.filter(r => r.rating === this.filterRating);
    }
    
    return filtered;
  }

  getRatingStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  getRatingColor(rating: number): string {
    if (rating >= 4) return 'rating-excellent';
    if (rating >= 3) return 'rating-good';
    if (rating >= 2) return 'rating-fair';
    return 'rating-poor';
  }

  getTypeColor(type: ReviewType): string {
    return type === ReviewType.SELLER_REVIEW ? 'type-seller' : 'type-buyer';
  }

  getUserName(userId: number): string {
    const users: {[key: number]: string} = {
      1: 'John Doe',
      2: 'Jane Smith',
      3: 'Mike Johnson',
      4: 'Sarah Wilson'
    };
    return users[userId] || `User #${userId}`;
  }

  getAuctionTitle(auctionId: number): string {
    const auctions: {[key: number]: string} = {
      1: 'iPhone 13 Pro',
      2: 'MacBook Air M2',
      3: 'Samsung Galaxy S23',
      4: 'iPad Pro 11"'
    };
    return auctions[auctionId] || `Auction #${auctionId}`;
  }

  getAverageRating(): number {
    if (this.reviews.length === 0) return 0;
    const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
    return Math.round((sum / this.reviews.length) * 10) / 10;
  }

  getSellerReviewsCount(): number {
    return this.reviews.filter(r => r.reviewType === ReviewType.SELLER_REVIEW).length;
  }

  getBuyerReviewsCount(): number {
    return this.reviews.filter(r => r.reviewType === ReviewType.BUYER_REVIEW).length;
  }
}