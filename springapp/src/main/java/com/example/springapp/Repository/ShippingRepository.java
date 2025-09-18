package com.example.springapp.Repository;

import com.example.springapp.Model.Shipping;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ShippingRepository extends JpaRepository<Shipping, Long> {
    
    // Basic queries
    List<Shipping> findByStatus(Shipping.ShippingStatus status);
    List<Shipping> findByShippingMethod(Shipping.ShippingMethod shippingMethod);
    Optional<Shipping> findByAuctionId(Long auctionId);
    List<Shipping> findBySellerId(Long sellerId);
    List<Shipping> findByBuyerId(Long buyerId);
    List<Shipping> findByTrackingNumber(String trackingNumber);
    
    // JPQL Queries
    @Query("SELECT s FROM Shipping s WHERE s.status = :status AND s.seller.id = :sellerId")
    List<Shipping> findShipmentsByStatusAndSeller(@Param("status") Shipping.ShippingStatus status, @Param("sellerId") Long sellerId);
    
    @Query("SELECT s FROM Shipping s WHERE s.status = :status AND s.buyer.id = :buyerId")
    List<Shipping> findShipmentsByStatusAndBuyer(@Param("status") Shipping.ShippingStatus status, @Param("buyerId") Long buyerId);
    
    @Query("SELECT s FROM Shipping s WHERE s.shippedDate >= :startDate AND s.shippedDate <= :endDate")
    List<Shipping> findShipmentsShippedBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT s FROM Shipping s WHERE s.estimatedDeliveryDate <= :date AND s.status IN ('SHIPPED', 'IN_TRANSIT')")
    List<Shipping> findOverdueShipments(@Param("date") LocalDateTime date);
    
    @Query("SELECT s FROM Shipping s WHERE s.actualDeliveryDate IS NULL AND s.estimatedDeliveryDate < :date")
    List<Shipping> findLateDeliveries(@Param("date") LocalDateTime date);
    
    @Query("SELECT s FROM Shipping s WHERE s.trackingNumber IS NOT NULL AND s.trackingNumber != ''")
    List<Shipping> findShipmentsWithTracking();
    
    @Query("SELECT s FROM Shipping s WHERE s.trackingNumber IS NULL OR s.trackingNumber = ''")
    List<Shipping> findShipmentsWithoutTracking();
    
    @Query("SELECT s FROM Shipping s WHERE s.shippingCost >= :minCost AND s.shippingCost <= :maxCost")
    List<Shipping> findShipmentsByCostRange(@Param("minCost") Double minCost, @Param("maxCost") Double maxCost);
    
    @Query("SELECT s FROM Shipping s WHERE s.country = :country")
    List<Shipping> findShipmentsByCountry(@Param("country") String country);
    
    @Query("SELECT s FROM Shipping s WHERE s.city = :city AND s.state = :state")
    List<Shipping> findShipmentsByCityAndState(@Param("city") String city, @Param("state") String state);
    
    @Query("SELECT s FROM Shipping s WHERE s.createdAt >= :startDate AND s.createdAt <= :endDate")
    List<Shipping> findShipmentsCreatedBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT COUNT(s) FROM Shipping s WHERE s.status = :status")
    Long countShipmentsByStatus(@Param("status") Shipping.ShippingStatus status);
    
    @Query("SELECT COUNT(s) FROM Shipping s WHERE s.shippingMethod = :method")
    Long countShipmentsByMethod(@Param("method") Shipping.ShippingMethod method);
    
    @Query("SELECT s FROM Shipping s WHERE s.seller.id = :sellerId ORDER BY s.createdAt DESC")
    List<Shipping> findShipmentsBySellerOrderByDateDesc(@Param("sellerId") Long sellerId);
    
    @Query("SELECT s FROM Shipping s WHERE s.buyer.id = :buyerId ORDER BY s.createdAt DESC")
    List<Shipping> findShipmentsByBuyerOrderByDateDesc(@Param("buyerId") Long buyerId);
    
    @Query("SELECT s FROM Shipping s WHERE s.status = 'DELIVERED' AND s.actualDeliveryDate IS NOT NULL")
    List<Shipping> findDeliveredShipments();
    
    @Query("SELECT s FROM Shipping s WHERE s.status IN ('FAILED_DELIVERY', 'RETURNED')")
    List<Shipping> findFailedShipments();
    
    @Query("SELECT s FROM Shipping s WHERE s.notes IS NOT NULL AND s.notes != ''")
    List<Shipping> findShipmentsWithNotes();
    
    @Query("SELECT s FROM Shipping s WHERE s.auction.id IN (SELECT a.id FROM Auction a WHERE a.status = 'COMPLETED')")
    List<Shipping> findShipmentsForCompletedAuctions();
}

