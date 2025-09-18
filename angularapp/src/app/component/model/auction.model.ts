export enum AuctionStatus {
  ACTIVE = 'ACTIVE',
  ENDED = 'ENDED',
  CANCELLED = 'CANCELLED'
}

export interface Auction {
  id: number;
  title: string;
  description: string;
  startingPrice: number;
  currentBid: number;
  reservePrice: number;
  endTime: Date;
  status: AuctionStatus;
  sellerId: number;
  categoryId: number;
  images: string[];
  condition: string;
  location: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAuctionRequest {
  title: string;
  description: string;
  startingPrice: number;
  startDate: Date;
  endDate: Date;
  categoryId: number;
  sellerId: number;
}

export interface UpdateAuctionRequest {
  title?: string;
  description?: string;
  startingPrice?: number;
  endDate?: Date;
  status?: string;
}
