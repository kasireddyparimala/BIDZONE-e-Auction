package com.example.springapp.Service;

import com.example.springapp.Model.Shipping;
import com.example.springapp.Model.Auction;
import com.example.springapp.Model.User;
import com.example.springapp.Repository.ShippingRepository;
import com.example.springapp.Repository.AuctionRepository;
import com.example.springapp.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ShippingService {
    
    @Autowired
    private ShippingRepository shippingRepository;
    
    @Autowired
    private AuctionRepository auctionRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    // Basic CRUD operations
    public List<Shipping> getAllShipments() {
        return shippingRepository.findAll();
    }
    
    public Optional<Shipping> getShippingById(Long id) {
        return shippingRepository.findById(id);
    }
    
    public Optional<Shipping> getShippingByAuctionId(Long auctionId) {
        return shippingRepository.findByAuctionId(auctionId);
    }
    
    public Shipping createShipping(Shipping shipping) {
        return shippingRepository.save(shipping);
    }
    
    public Shipping updateShipping(Long id, Shipping shippingDetails) {
        Optional<Shipping> shippingOptional = shippingRepository.findById(id);
        if (shippingOptional.isPresent()) {
            Shipping shipping = shippingOptional.get();
            shipping.setAuction(shippingDetails.getAuction());
            shipping.setSeller(shippingDetails.getSeller());
            shipping.setBuyer(shippingDetails.getBuyer());
            shipping.setShippingCost(shippingDetails.getShippingCost());
            shipping.setShippingMethod(shippingDetails.getShippingMethod());
            shipping.setStatus(shippingDetails.getStatus());
            shipping.setTrackingNumber(shippingDetails.getTrackingNumber());
            shipping.setShippingAddress(shippingDetails.getShippingAddress());
            shipping.setCity(shippingDetails.getCity());
            shipping.setState(shippingDetails.getState());
            shipping.setPostalCode(shippingDetails.getPostalCode());
            shipping.setCountry(shippingDetails.getCountry());
            shipping.setEstimatedDeliveryDate(shippingDetails.getEstimatedDeliveryDate());
            shipping.setActualDeliveryDate(shippingDetails.getActualDeliveryDate());
            shipping.setShippedDate(shippingDetails.getShippedDate());
            shipping.setNotes(shippingDetails.getNotes());
            return shippingRepository.save(shipping);
        }
        return null;
    }
    
    public boolean deleteShipping(Long id) {
        if (shippingRepository.existsById(id)) {
            shippingRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    // Status-based queries
    public List<Shipping> getShipmentsByStatus(Shipping.ShippingStatus status) {
        return shippingRepository.findByStatus(status);
    }
    
    public List<Shipping> getShipmentsByMethod(Shipping.ShippingMethod method) {
        return shippingRepository.findByShippingMethod(method);
    }
    
    public List<Shipping> getShipmentsBySeller(Long sellerId) {
        return shippingRepository.findBySellerId(sellerId);
    }
    
    public List<Shipping> getShipmentsByBuyer(Long buyerId) {
        return shippingRepository.findByBuyerId(buyerId);
    }
    
    // Advanced JPQL-based methods
    public List<Shipping> getShipmentsByStatusAndSeller(Shipping.ShippingStatus status, Long sellerId) {
        return shippingRepository.findShipmentsByStatusAndSeller(status, sellerId);
    }
    
    public List<Shipping> getShipmentsByStatusAndBuyer(Shipping.ShippingStatus status, Long buyerId) {
        return shippingRepository.findShipmentsByStatusAndBuyer(status, buyerId);
    }
    
    public List<Shipping> getShipmentsShippedBetween(LocalDateTime startDate, LocalDateTime endDate) {
        return shippingRepository.findShipmentsShippedBetween(startDate, endDate);
    }
    
    public List<Shipping> getOverdueShipments() {
        return shippingRepository.findOverdueShipments(LocalDateTime.now());
    }
    
    public List<Shipping> getLateDeliveries() {
        return shippingRepository.findLateDeliveries(LocalDateTime.now());
    }
    
    public List<Shipping> getShipmentsWithTracking() {
        return shippingRepository.findShipmentsWithTracking();
    }
    
    public List<Shipping> getShipmentsWithoutTracking() {
        return shippingRepository.findShipmentsWithoutTracking();
    }
    
    public List<Shipping> getShipmentsByCostRange(Double minCost, Double maxCost) {
        return shippingRepository.findShipmentsByCostRange(minCost, maxCost);
    }
    
    public List<Shipping> getShipmentsByCountry(String country) {
        return shippingRepository.findShipmentsByCountry(country);
    }
    
    public List<Shipping> getShipmentsByCityAndState(String city, String state) {
        return shippingRepository.findShipmentsByCityAndState(city, state);
    }
    
    public List<Shipping> getShipmentsCreatedBetween(LocalDateTime startDate, LocalDateTime endDate) {
        return shippingRepository.findShipmentsCreatedBetween(startDate, endDate);
    }
    
    public Long getShipmentCountByStatus(Shipping.ShippingStatus status) {
        return shippingRepository.countShipmentsByStatus(status);
    }
    
    public Long getShipmentCountByMethod(Shipping.ShippingMethod method) {
        return shippingRepository.countShipmentsByMethod(method);
    }
    
    public List<Shipping> getShipmentsBySellerOrderByDateDesc(Long sellerId) {
        return shippingRepository.findShipmentsBySellerOrderByDateDesc(sellerId);
    }
    
    public List<Shipping> getShipmentsByBuyerOrderByDateDesc(Long buyerId) {
        return shippingRepository.findShipmentsByBuyerOrderByDateDesc(buyerId);
    }
    
    public List<Shipping> getDeliveredShipments() {
        return shippingRepository.findDeliveredShipments();
    }
    
    public List<Shipping> getFailedShipments() {
        return shippingRepository.findFailedShipments();
    }
    
    public List<Shipping> getShipmentsWithNotes() {
        return shippingRepository.findShipmentsWithNotes();
    }
    
    public List<Shipping> getShipmentsForCompletedAuctions() {
        return shippingRepository.findShipmentsForCompletedAuctions();
    }
    
    // Business logic methods
    public Shipping createShippingForAuction(Long auctionId, Long sellerId, Long buyerId, 
                                           BigDecimal shippingCost, Shipping.ShippingMethod method) {
        Optional<Auction> auctionOpt = auctionRepository.findById(auctionId);
        Optional<User> sellerOpt = userRepository.findById(sellerId);
        Optional<User> buyerOpt = userRepository.findById(buyerId);
        
        if (auctionOpt.isPresent() && sellerOpt.isPresent() && buyerOpt.isPresent()) {
            Shipping shipping = new Shipping(auctionOpt.get(), sellerOpt.get(), buyerOpt.get(), 
                                           shippingCost, method);
            return shippingRepository.save(shipping);
        }
        return null;
    }
    
    public boolean updateShippingStatus(Long shippingId, Shipping.ShippingStatus status) {
        Optional<Shipping> shippingOpt = shippingRepository.findById(shippingId);
        if (shippingOpt.isPresent()) {
            Shipping shipping = shippingOpt.get();
            shipping.setStatus(status);
            
            // Update relevant dates based on status
            switch (status) {
                case SHIPPED:
                    if (shipping.getShippedDate() == null) {
                        shipping.setShippedDate(LocalDateTime.now());
                    }
                    break;
                case DELIVERED:
                    if (shipping.getActualDeliveryDate() == null) {
                        shipping.setActualDeliveryDate(LocalDateTime.now());
                    }
                    break;
            }
            
            shippingRepository.save(shipping);
            return true;
        }
        return false;
    }
    
    public boolean updateTrackingNumber(Long shippingId, String trackingNumber) {
        Optional<Shipping> shippingOpt = shippingRepository.findById(shippingId);
        if (shippingOpt.isPresent()) {
            Shipping shipping = shippingOpt.get();
            shipping.setTrackingNumber(trackingNumber);
            shippingRepository.save(shipping);
            return true;
        }
        return false;
    }
    
    public boolean updateDeliveryAddress(Long shippingId, String address, String city, 
                                       String state, String postalCode, String country) {
        Optional<Shipping> shippingOpt = shippingRepository.findById(shippingId);
        if (shippingOpt.isPresent()) {
            Shipping shipping = shippingOpt.get();
            shipping.setShippingAddress(address);
            shipping.setCity(city);
            shipping.setState(state);
            shipping.setPostalCode(postalCode);
            shipping.setCountry(country);
            shippingRepository.save(shipping);
            return true;
        }
        return false;
    }
    
    public List<Shipping> getPendingShipments() {
        return shippingRepository.findByStatus(Shipping.ShippingStatus.PENDING);
    }
    
    public List<Shipping> getInTransitShipments() {
        return shippingRepository.findByStatus(Shipping.ShippingStatus.IN_TRANSIT);
    }
    
    public List<Shipping> getShipmentsNeedingAttention() {
        List<Shipping> overdue = getOverdueShipments();
        List<Shipping> late = getLateDeliveries();
        overdue.addAll(late);
        return overdue;
    }
    
    public Long getTotalShipmentsCount() {
        return shippingRepository.count();
    }
    
    public Long getActiveShipmentsCount() {
        return getShipmentCountByStatus(Shipping.ShippingStatus.SHIPPED) + 
               getShipmentCountByStatus(Shipping.ShippingStatus.IN_TRANSIT);
    }
}

