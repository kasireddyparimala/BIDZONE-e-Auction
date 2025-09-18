package com.example.springapp.Repository;

import com.example.springapp.Model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    
    // Basic queries
    List<Payment> findByStatus(Payment.PaymentStatus status);
    List<Payment> findByPayerId(Long payerId);
    List<Payment> findByReceiverId(Long receiverId);
    Optional<Payment> findByAuctionId(Long auctionId);
    List<Payment> findByPaymentMethod(Payment.PaymentMethod paymentMethod);
    List<Payment> findByTransactionId(String transactionId);
    
    // JPQL Queries
    @Query("SELECT p FROM Payment p WHERE p.amount BETWEEN :minAmount AND :maxAmount")
    List<Payment> findByAmountRange(@Param("minAmount") BigDecimal minAmount, @Param("maxAmount") BigDecimal maxAmount);
    
    @Query("SELECT p FROM Payment p WHERE p.payer.id = :payerId AND p.status = :status")
    List<Payment> findByPayerAndStatus(@Param("payerId") Long payerId, @Param("status") Payment.PaymentStatus status);
    
    @Query("SELECT p FROM Payment p WHERE p.receiver.id = :receiverId AND p.status = :status")
    List<Payment> findByReceiverAndStatus(@Param("receiverId") Long receiverId, @Param("status") Payment.PaymentStatus status);
    
    @Query("SELECT p FROM Payment p WHERE p.paymentDate >= :startDate AND p.paymentDate <= :endDate")
    List<Payment> findByPaymentDateBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT p FROM Payment p WHERE p.payer.id = :payerId AND p.paymentDate >= :startDate")
    List<Payment> findByPayerAfterDate(@Param("payerId") Long payerId, @Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT p FROM Payment p WHERE p.receiver.id = :receiverId AND p.paymentDate >= :startDate")
    List<Payment> findByReceiverAfterDate(@Param("receiverId") Long receiverId, @Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT p FROM Payment p WHERE p.status = 'COMPLETED' AND p.paymentDate >= :startDate")
    List<Payment> findCompletedPaymentsAfterDate(@Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT p FROM Payment p WHERE p.status = 'FAILED' AND p.paymentDate >= :startDate")
    List<Payment> findFailedPaymentsAfterDate(@Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT p FROM Payment p WHERE p.paymentMethod = :method AND p.status = 'COMPLETED'")
    List<Payment> findCompletedPaymentsByMethod(@Param("method") Payment.PaymentMethod method);
    
    @Query("SELECT COUNT(p) FROM Payment p WHERE p.payer.id = :payerId")
    Long countPaymentsByPayer(@Param("payerId") Long payerId);
    
    @Query("SELECT COUNT(p) FROM Payment p WHERE p.receiver.id = :receiverId")
    Long countPaymentsByReceiver(@Param("receiverId") Long receiverId);
    
    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.receiver.id = :receiverId AND p.status = 'COMPLETED'")
    BigDecimal getTotalReceivedByUser(@Param("receiverId") Long receiverId);
    
    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.payer.id = :payerId AND p.status = 'COMPLETED'")
    BigDecimal getTotalPaidByUser(@Param("payerId") Long payerId);
    
    @Query("SELECT AVG(p.amount) FROM Payment p WHERE p.status = 'COMPLETED'")
    BigDecimal getAveragePaymentAmount();
    
    @Query("SELECT p FROM Payment p WHERE p.auction.id = :auctionId AND p.status = 'COMPLETED'")
    List<Payment> findCompletedPaymentsByAuction(@Param("auctionId") Long auctionId);
    
    @Query("SELECT p FROM Payment p ORDER BY p.paymentDate DESC")
    List<Payment> findPaymentsOrderByDateDesc();
    
    @Query("SELECT p FROM Payment p WHERE p.status = 'PENDING' AND p.paymentDate < :cutoffDate")
    List<Payment> findPendingPaymentsOlderThan(@Param("cutoffDate") LocalDateTime cutoffDate);
}
