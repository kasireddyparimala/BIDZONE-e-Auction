import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Shipping, CreateShippingRequest, ShippingStatus, ShippingMethod, Address } from '../../model/shipping.model';

@Component({
  selector: 'app-shipping',
  imports: [CommonModule, FormsModule],
  templateUrl: './shipping.html',
  styleUrl: './shipping.css'
})
export class ShippingComponent implements OnInit {
  // Shipping list
  shippings: Shipping[] = [];
  shipments: Shipping[] = [];
  
  // Selected shipping for editing
  selectedShipping: Shipping | null = null;
  
  // New shipping form data
  newShipping: CreateShippingRequest = {
    paymentId: 0,
    auctionId: 1,
    shippingMethod: ShippingMethod.STANDARD,
    shippingCost: 0,
    estimatedDelivery: new Date(),
    senderAddress: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'USA'
    },
    receiverAddress: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'USA'
    }
  };
  
  // Status and method options
  shippingStatusOptions = Object.values(ShippingStatus);
  shippingMethodOptions = Object.values(ShippingMethod);
  
  // UI state
  showCreateForm = false;
  isLoading = false;

  ngOnInit() {
    this.loadShippings();
  }

  loadShippings() {
    this.isLoading = true;
    // Mock data - replace with actual API call
    this.shippings = [
      {
        shippingId: 1,
        paymentId: 1001,
        auctionId: 1,
        shippingMethod: ShippingMethod.EXPRESS,
        shippingCost: 15.99,
        shippingStatus: ShippingStatus.DELIVERED,
        trackingNumber: 'TR123456789',
        senderAddress: {
          street: '789 Seller St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA'
        },
        receiverAddress: {
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10002',
          country: 'USA'
        },
        estimatedDelivery: new Date('2024-01-12'),
        actualDelivery: new Date('2024-01-11'),
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-11')
      },
      {
        shippingId: 2,
        paymentId: 1002,
        auctionId: 2,
        shippingMethod: ShippingMethod.STANDARD,
        shippingCost: 8.99,
        shippingStatus: ShippingStatus.IN_TRANSIT,
        trackingNumber: 'TR987654321',
        senderAddress: {
          street: '456 Seller Ave',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90210',
          country: 'USA'
        },
        receiverAddress: {
          street: '456 Oak Ave',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90211',
          country: 'USA'
        },
        estimatedDelivery: new Date('2024-01-15'),
        createdAt: new Date('2024-01-11'),
        updatedAt: new Date('2024-01-12')
      }
    ];
    this.shipments = [...this.shippings];
    this.isLoading = false;
  }

  createShipping() {
    if (this.isValidShipping(this.newShipping)) {
      const shipping: Shipping = {
        ...this.newShipping,
        shippingId: this.shippings.length + 1,
        shippingStatus: ShippingStatus.PENDING,
        trackingNumber: `TR${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      this.shippings.push(shipping);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  editShipping(shipping: Shipping) {
    this.selectedShipping = { ...shipping };
  }

  updateShipping() {
    if (this.selectedShipping) {
      const index = this.shippings.findIndex(s => s.shippingId === this.selectedShipping!.shippingId);
      if (index !== -1) {
        this.shippings[index] = { 
          ...this.selectedShipping,
          updatedAt: new Date()
        };
        this.selectedShipping = null;
      }
    }
  }

  deleteShipping(shippingId: number) {
    if (confirm('Are you sure you want to delete this shipping record?')) {
      this.shippings = this.shippings.filter(s => s.shippingId !== shippingId);
    }
  }

  cancelEdit() {
    this.selectedShipping = null;
  }

  resetForm() {
    this.newShipping = {
      paymentId: 0,
      auctionId: 1,
      shippingMethod: ShippingMethod.STANDARD,
      shippingCost: 0,
      estimatedDelivery: new Date(),
      senderAddress: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'USA'
      },
      receiverAddress: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'USA'
      }
    };
  }

  private isValidShipping(shipping: CreateShippingRequest): boolean {
    return shipping.paymentId > 0 && 
           shipping.shippingCost >= 0 && 
           shipping.senderAddress.street.trim().length > 0 &&
           shipping.senderAddress.city.trim().length > 0 &&
           shipping.receiverAddress.street.trim().length > 0 &&
           shipping.receiverAddress.city.trim().length > 0;
  }

  getStatusColor(status: ShippingStatus): string {
    switch (status) {
      case ShippingStatus.PENDING: return 'status-pending';
      case ShippingStatus.PROCESSING: return 'status-processing';
      case ShippingStatus.SHIPPED: return 'status-shipped';
      case ShippingStatus.IN_TRANSIT: return 'status-transit';
      case ShippingStatus.OUT_FOR_DELIVERY: return 'status-delivery';
      case ShippingStatus.DELIVERED: return 'status-delivered';
      case ShippingStatus.FAILED_DELIVERY: return 'status-failed';
      case ShippingStatus.RETURNED: return 'status-returned';
      default: return 'status-pending';
    }
  }

  getMethodColor(method: ShippingMethod): string {
    switch (method) {
      case ShippingMethod.STANDARD: return 'method-standard';
      case ShippingMethod.EXPRESS: return 'method-express';
      case ShippingMethod.OVERNIGHT: return 'method-overnight';
      case ShippingMethod.INTERNATIONAL: return 'method-international';
      case ShippingMethod.PICKUP: return 'method-pickup';
      default: return 'method-standard';
    }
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

  formatAddress(address: Address): string {
    return `${address.street}, ${address.city}, ${address.state} ${address.zipCode}, ${address.country}`;
  }

  getPendingShipmentsCount(): number {
    return this.shippings.filter(s => s.shippingStatus === ShippingStatus.PENDING).length;
  }

  getInTransitShipmentsCount(): number {
    return this.shippings.filter(s => s.shippingStatus === ShippingStatus.IN_TRANSIT).length;
  }

  getDeliveredShipmentsCount(): number {
    return this.shippings.filter(s => s.shippingStatus === ShippingStatus.DELIVERED).length;
  }

  getTotalShippingCost(): number {
    return this.shippings.reduce((sum, s) => sum + s.shippingCost, 0);
  }

  // Missing methods for template
  getTotalShipmentsCount(): number {
    return this.shippings.length;
  }

  getMethodDisplay(method: ShippingMethod): string {
    switch (method) {
      case ShippingMethod.STANDARD: return 'Standard';
      case ShippingMethod.EXPRESS: return 'Express';
      case ShippingMethod.OVERNIGHT: return 'Overnight';
      case ShippingMethod.INTERNATIONAL: return 'International';
      case ShippingMethod.PICKUP: return 'Pickup';
      default: return method;
    }
  }

  getStatusDisplay(status: ShippingStatus): string {
    switch (status) {
      case ShippingStatus.PENDING: return 'Pending';
      case ShippingStatus.PROCESSING: return 'Processing';
      case ShippingStatus.SHIPPED: return 'Shipped';
      case ShippingStatus.IN_TRANSIT: return 'In Transit';
      case ShippingStatus.OUT_FOR_DELIVERY: return 'Out for Delivery';
      case ShippingStatus.DELIVERED: return 'Delivered';
      case ShippingStatus.FAILED_DELIVERY: return 'Failed Delivery';
      case ShippingStatus.RETURNED: return 'Returned';
      default: return status;
    }
  }
}