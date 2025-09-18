export interface Review {
  reviewId?: number;
  auctionId: number;
  reviewerId: number;
  revieweeId: number;
  rating: number;
  comment?: string;
  reviewType: ReviewType;
  createdAt?: Date;
}

export enum ReviewType {
  SELLER_REVIEW = 'SELLER_REVIEW',
  BUYER_REVIEW = 'BUYER_REVIEW'
}

export interface CreateReviewRequest {
  auctionId: number;
  reviewerId: number;
  revieweeId: number;
  rating: number;
  comment?: string;
  reviewType: ReviewType;
}

export interface ReviewSummary {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: {
    oneStar: number;
    twoStar: number;
    threeStar: number;
    fourStar: number;
    fiveStar: number;
  };
}
