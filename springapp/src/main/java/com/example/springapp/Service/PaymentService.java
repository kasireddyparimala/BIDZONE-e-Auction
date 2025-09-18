package com.example.springapp.Service;

import com.example.springapp.Model.Payment;
import com.example.springapp.Repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    // Basic CRUD operations
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
    
    public Optional<Payment> getPaymentById(Long id) {
        return paymentRepository.findById(id);
    }
    
    public Payment createPayment(Payment payment) {
        return paymentRepository.save(payment);
    }
    
    public Payment updatePayment(Long id, Payment paymentDetails) {
        Optional<Payment> paymentOptional = paymentRepository.findById(id);
        if (paymentOptional.isPresent()) {
            Payment payment = paymentOptional.get();
            payment.setAuction(paymentDetails.getAuction());
            payment.setPayer(paymentDetails.getPayer());
            payment.setReceiver(paymentDetails.getReceiver());
            payment.setAmount(paymentDetails.getAmount());
            payment.setPaymentMethod(paymentDetails.getPaymentMethod());
            payment.setStatus(paymentDetails.getStatus());
            payment.setTransactionId(paymentDetails.getTransactionId());
            payment.setPayerEmail(paymentDetails.getPayerEmail());
            payment.setPaymentDate(paymentDetails.getPaymentDate());
            payment.setDescription(paymentDetails.getDescription());
            return paymentRepository.save(payment);
        }
        return null;
    }
    
    public boolean deletePayment(Long id) {
        if (paymentRepository.existsById(id)) {
            paymentRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<Payment> getPaymentsByStatus(String status) {
        return paymentRepository.findByStatus(Payment.PaymentStatus.valueOf(status.toUpperCase()));
    }
    
    public List<Payment> getPaymentsByPayer(Long payerId) {
        return paymentRepository.findByPayerId(payerId);
    }
    
    public List<Payment> getPaymentsByReceiver(Long receiverId) {
        return paymentRepository.findByReceiverId(receiverId);
    }
    
    public Optional<Payment> getPaymentByAuction(Long auctionId) {
        return paymentRepository.findByAuctionId(auctionId);
    }
    
    // Advanced JPQL-based methods
    public List<Payment> getPaymentsByAmountRange(BigDecimal minAmount, BigDecimal maxAmount) {
        return paymentRepository.findByAmountRange(minAmount, maxAmount);
    }
    
    public List<Payment> getPaymentsByPayerAndStatus(Long payerId, Payment.PaymentStatus status) {
        return paymentRepository.findByPayerAndStatus(payerId, status);
    }
    
    public List<Payment> getPaymentsByReceiverAndStatus(Long receiverId, Payment.PaymentStatus status) {
        return paymentRepository.findByReceiverAndStatus(receiverId, status);
    }
    
    public List<Payment> getPaymentsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return paymentRepository.findByPaymentDateBetween(startDate, endDate);
    }
    
    public List<Payment> getPaymentsByPayerAfterDate(Long payerId, LocalDateTime startDate) {
        return paymentRepository.findByPayerAfterDate(payerId, startDate);
    }
    
    public List<Payment> getPaymentsByReceiverAfterDate(Long receiverId, LocalDateTime startDate) {
        return paymentRepository.findByReceiverAfterDate(receiverId, startDate);
    }
    
    public List<Payment> getCompletedPaymentsAfterDate(LocalDateTime startDate) {
        return paymentRepository.findCompletedPaymentsAfterDate(startDate);
    }
    
    public List<Payment> getFailedPaymentsAfterDate(LocalDateTime startDate) {
        return paymentRepository.findFailedPaymentsAfterDate(startDate);
    }
    
    public List<Payment> getCompletedPaymentsByMethod(Payment.PaymentMethod method) {
        return paymentRepository.findCompletedPaymentsByMethod(method);
    }
    
    public Long getPaymentCountByPayer(Long payerId) {
        return paymentRepository.countPaymentsByPayer(payerId);
    }
    
    public Long getPaymentCountByReceiver(Long receiverId) {
        return paymentRepository.countPaymentsByReceiver(receiverId);
    }
    
    public BigDecimal getTotalReceivedByUser(Long receiverId) {
        return paymentRepository.getTotalReceivedByUser(receiverId);
    }
    
    public BigDecimal getTotalPaidByUser(Long payerId) {
        return paymentRepository.getTotalPaidByUser(payerId);
    }
    
    public BigDecimal getAveragePaymentAmount() {
        return paymentRepository.getAveragePaymentAmount();
    }
    
    public List<Payment> getCompletedPaymentsByAuction(Long auctionId) {
        return paymentRepository.findCompletedPaymentsByAuction(auctionId);
    }
    
    public List<Payment> getPaymentsOrderByDateDesc() {
        return paymentRepository.findPaymentsOrderByDateDesc();
    }
    
    public List<Payment> getPendingPaymentsOlderThan(LocalDateTime cutoffDate) {
        return paymentRepository.findPendingPaymentsOlderThan(cutoffDate);
    }
    
    // Business logic methods
    public List<Payment> getTodayPayments() {
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        LocalDateTime endOfDay = LocalDateTime.now().withHour(23).withMinute(59).withSecond(59);
        return paymentRepository.findByPaymentDateBetween(startOfDay, endOfDay);
    }
    
    public List<Payment> getRecentPayments(int days) {
        LocalDateTime cutoffDate = LocalDateTime.now().minusDays(days);
        return paymentRepository.findByPaymentDateBetween(cutoffDate, LocalDateTime.now());
    }
    
    public List<Payment> getHighValuePayments(BigDecimal threshold) {
        return paymentRepository.findByAmountRange(threshold, new BigDecimal("999999.99"));
    }
    
    public List<Payment> getSuccessfulPayments() {
        return paymentRepository.findByStatus(Payment.PaymentStatus.COMPLETED);
    }
    
    public List<Payment> getFailedPayments() {
        return paymentRepository.findByStatus(Payment.PaymentStatus.FAILED);
    }
    
    public Long getTotalPaymentsCount() {
        return paymentRepository.count();
    }
    
    public BigDecimal getTotalRevenue() {
        return paymentRepository.getTotalReceivedByUser(null);
    }
}
