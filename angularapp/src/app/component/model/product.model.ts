export interface Product {
  productId?: number;
  auctionId: number;
  productName: string;
  description: string;
  condition: ProductCondition;
  brand?: string;
  model?: string;
  weight?: number;
  dimensions?: string;
  images?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export enum ProductCondition {
  NEW = 'NEW',
  LIKE_NEW = 'LIKE_NEW',
  VERY_GOOD = 'VERY_GOOD',
  GOOD = 'GOOD',
  ACCEPTABLE = 'ACCEPTABLE',
  POOR = 'POOR'
}

export interface CreateProductRequest {
  auctionId: number;
  productName: string;
  description: string;
  condition: ProductCondition;
  brand?: string;
  model?: string;
  weight?: number;
  dimensions?: string;
  images?: string[];
}
