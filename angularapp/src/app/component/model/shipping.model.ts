export interface Shipping {
  shippingId?: number;
  paymentId: number;
  auctionId?: number;
  carrierId?: number;
  trackingNumber?: string;
  shippingMethod: ShippingMethod;
  shippingCost: number;
  estimatedDelivery?: Date;
  actualDelivery?: Date;
  shippingStatus: ShippingStatus;
  senderAddress: Address;
  receiverAddress: Address;
  createdAt?: Date;
  updatedAt?: Date;
}

export enum ShippingMethod {
  STANDARD = 'STANDARD',
  EXPRESS = 'EXPRESS',
  OVERNIGHT = 'OVERNIGHT',
  INTERNATIONAL = 'INTERNATIONAL',
  PICKUP = 'PICKUP'
}

export enum ShippingStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  IN_TRANSIT = 'IN_TRANSIT',
  OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
  DELIVERED = 'DELIVERED',
  FAILED_DELIVERY = 'FAILED_DELIVERY',
  RETURNED = 'RETURNED'
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone?: string;
}

export interface CreateShippingRequest {
  paymentId: number;
  auctionId?: number;
  carrierId?: number;
  shippingMethod: ShippingMethod;
  shippingCost: number;
  estimatedDelivery?: Date;
  senderAddress: Address;
  receiverAddress: Address;
}
