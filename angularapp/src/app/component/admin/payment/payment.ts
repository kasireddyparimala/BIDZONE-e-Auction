import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Payment, CreatePaymentRequest, PaymentStatus, PaymentMethod } from '../../model/payment.model';

@Component({
  selector: 'app-payment',
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class PaymentComponent implements OnInit {
  // Payments list
  payments: Payment[] = [];
  
  // Selected payment for editing
  selectedPayment: Payment | null = null;
  
  // New payment form data
  newPayment: CreatePaymentRequest = {
    auctionId: 1,
    payerId: 1,
    amount: 0,
    paymentMethod: PaymentMethod.CREDIT_CARD
  };
  
  // Payment status and method options
  paymentStatusOptions = Object.values(PaymentStatus);
  paymentMethodOptions = Object.values(PaymentMethod);
  
  // UI state
  showCreateForm = false;
  isLoading = false;

  ngOnInit() {
    this.loadPayments();
  }

  loadPayments() {
    this.isLoading = true;
    // Mock data - replace with actual API call
    this.payments = [
      {
        paymentId: 1,
        auctionId: 1,
        payerId: 2,
        amount: 950.00,
        paymentMethod: PaymentMethod.CREDIT_CARD,
        paymentStatus: PaymentStatus.COMPLETED,
        transactionId: 'TXN_001_950',
        paymentDate: new Date('2024-01-10T16:30:00'),
        notes: 'Processing fee: $28.50'
      },
      {
        paymentId: 2,
        auctionId: 2,
        payerId: 1,
        amount: 1200.00,
        paymentMethod: PaymentMethod.PAYPAL,
        paymentStatus: PaymentStatus.PENDING,
        transactionId: 'PP_002_1200',
        paymentDate: new Date('2024-01-11T10:15:00'),
        notes: 'Processing fee: $36.00'
      },
      {
        paymentId: 3,
        auctionId: 3,
        payerId: 3,
        amount: 750.00,
        paymentMethod: PaymentMethod.BANK_TRANSFER,
        paymentStatus: PaymentStatus.FAILED,
        transactionId: 'BT_003_750',
        paymentDate: new Date('2024-01-09T14:20:00'),
        notes: 'Processing fee: $15.00 - Failed due to insufficient funds'
      },
      {
        paymentId: 4,
        auctionId: 4,
        payerId: 4,
        amount: 2500.00,
        paymentMethod: PaymentMethod.CREDIT_CARD,
        paymentStatus: PaymentStatus.REFUNDED,
        transactionId: 'TXN_004_2500',
        paymentDate: new Date('2024-01-08T11:45:00'),
        notes: 'Processing fee: $75.00 - Refunded $2500.00 on 2024-01-12'
      }
    ];
    this.isLoading = false;
  }

  createPayment() {
    if (this.isValidPayment(this.newPayment)) {
      const payment: Payment = {
        ...this.newPayment,
        paymentId: this.payments.length + 1,
        paymentStatus: PaymentStatus.PENDING,
        transactionId: `TXN_${Date.now()}`,
        paymentDate: new Date()
      };
      
      this.payments.push(payment);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  editPayment(payment: Payment) {
    this.selectedPayment = { ...payment };
  }

  updatePayment() {
    if (this.selectedPayment) {
      const index = this.payments.findIndex(p => p.paymentId === this.selectedPayment!.paymentId);
      if (index !== -1) {
        this.payments[index] = { 
          ...this.selectedPayment
        };
        this.selectedPayment = null;
      }
    }
  }

  deletePayment(paymentId: number) {
    if (confirm('Are you sure you want to delete this payment?')) {
      this.payments = this.payments.filter(p => p.paymentId !== paymentId);
    }
  }

  // Payment actions
  processRefund(payment: Payment) {
    if (payment.paymentStatus === PaymentStatus.COMPLETED && confirm('Process refund for this payment?')) {
      payment.paymentStatus = PaymentStatus.REFUNDED;
      payment.notes = (payment.notes || '') + ` - Refunded $${payment.amount} on ${new Date().toLocaleDateString()}`;
    }
  }

  retryPayment(payment: Payment) {
    if (payment.paymentStatus === PaymentStatus.FAILED && confirm('Retry this payment?')) {
      payment.paymentStatus = PaymentStatus.PENDING;
      payment.notes = (payment.notes || '') + ` - Retry attempted on ${new Date().toLocaleDateString()}`;
    }
  }

  cancelEdit() {
    this.selectedPayment = null;
  }

  resetForm() {
    this.newPayment = {
      auctionId: 1,
      payerId: 1,
      amount: 0,
      paymentMethod: PaymentMethod.CREDIT_CARD
    };
  }

  private isValidPayment(payment: CreatePaymentRequest): boolean {
    return payment.amount > 0 && payment.auctionId > 0 && payment.payerId > 0;
  }

  getStatusColor(status: PaymentStatus): string {
    switch (status) {
      case PaymentStatus.COMPLETED: return 'status-completed';
      case PaymentStatus.PENDING: return 'status-pending';
      case PaymentStatus.FAILED: return 'status-failed';
      case PaymentStatus.REFUNDED: return 'status-refunded';
      default: return 'status-pending';
    }
  }

  getMethodColor(method: PaymentMethod): string {
    switch (method) {
      case PaymentMethod.CREDIT_CARD: return 'method-card';
      case PaymentMethod.DEBIT_CARD: return 'method-card';
      case PaymentMethod.PAYPAL: return 'method-paypal';
      case PaymentMethod.BANK_TRANSFER: return 'method-bank';
      case PaymentMethod.WALLET: return 'method-wallet';
      default: return 'method-card';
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

  getPayerName(payerId: number): string {
    const payers: {[key: number]: string} = {
      1: 'John Doe',
      2: 'Jane Smith',
      3: 'Mike Johnson',
      4: 'Sarah Wilson'
    };
    return payers[payerId] || `User #${payerId}`;
  }

  getCompletedPaymentsCount(): number {
    return this.payments.filter(p => p.paymentStatus === PaymentStatus.COMPLETED).length;
  }

  getPendingPaymentsCount(): number {
    return this.payments.filter(p => p.paymentStatus === PaymentStatus.PENDING).length;
  }

  getTotalRevenue(): number {
    return this.payments
      .filter(p => p.paymentStatus === PaymentStatus.COMPLETED)
      .reduce((sum, p) => sum + p.amount, 0);
  }

  getTotalProcessingFees(): number {
    // Calculate estimated 3% processing fees
    return this.payments
      .filter(p => p.paymentStatus === PaymentStatus.COMPLETED)
      .reduce((sum, p) => sum + (p.amount * 0.03), 0);
  }
}
