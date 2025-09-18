package com.example.springapp.Service;

import com.example.springapp.Model.Auction;
import com.example.springapp.Repository.AuctionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class AuctionService {
    
    @Autowired
    private AuctionRepository auctionRepository;
    
    // Basic CRUD operations
    public List<Auction> getAllAuctions() {
        return auctionRepository.findAll();
    }
    
    public Optional<Auction> getAuctionById(Long id) {
        return auctionRepository.findById(id);
    }
    
    public Auction createAuction(Auction auction) {
        return auctionRepository.save(auction);
    }
    
    public Auction updateAuction(Long id, Auction auctionDetails) {
        Optional<Auction> auctionOptional = auctionRepository.findById(id);
        if (auctionOptional.isPresent()) {
            Auction auction = auctionOptional.get();
            auction.setProduct(auctionDetails.getProduct());
            auction.setStartTime(auctionDetails.getStartTime());
            auction.setEndTime(auctionDetails.getEndTime());
            auction.setStatus(auctionDetails.getStatus());
            auction.setReservePrice(auctionDetails.getReservePrice());
            auction.setBidIncrement(auctionDetails.getBidIncrement());
            return auctionRepository.save(auction);
        }
        return null;
    }
    
    public boolean deleteAuction(Long id) {
        if (auctionRepository.existsById(id)) {
            auctionRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<Auction> getActiveAuctions() {
        return auctionRepository.findByStatus(Auction.AuctionStatus.ACTIVE);
    }
    
    public Optional<Auction> getAuctionByProduct(Long productId) {
        return auctionRepository.findByProductId(productId);
    }
    
    // Advanced JPQL-based methods
    public List<Auction> getActiveAuctionsAfterTime(Auction.AuctionStatus status, LocalDateTime currentTime) {
        return auctionRepository.findActiveAuctionsAfterTime(status, currentTime);
    }
    
    public List<Auction> getCurrentlyActiveAuctions(LocalDateTime currentTime) {
        return auctionRepository.findCurrentlyActiveAuctions(currentTime);
    }
    
    public List<Auction> getExpiredAuctions(LocalDateTime currentTime) {
        return auctionRepository.findExpiredAuctions(currentTime);
    }
    
    public List<Auction> getAuctionsBySeller(Long sellerId) {
        return auctionRepository.findAuctionsBySeller(sellerId);
    }
    
    public List<Auction> getActiveAuctionsByCategory(Long categoryId) {
        return auctionRepository.findActiveAuctionsByCategory(categoryId);
    }
    
    public List<Auction> getAuctionsWithReservePrice() {
        return auctionRepository.findAuctionsWithReservePrice();
    }
    
    public List<Auction> getAuctionsWhereUserBid(Long bidderId) {
        return auctionRepository.findAuctionsWhereUserBid(bidderId);
    }
    
    public List<Auction> getAuctionsWithoutBids() {
        return auctionRepository.findAuctionsWithoutBids();
    }
    
    public List<Auction> getAuctionsWithMinimumBids(Long minBidCount) {
        return auctionRepository.findAuctionsWithMinimumBids(minBidCount);
    }
    
    public List<Auction> getAuctionsOrderByEndTimeAsc() {
        return auctionRepository.findAuctionsOrderByEndTimeAsc();
    }
    
    public List<Auction> getAuctionsCreatedBetween(LocalDateTime startDate, LocalDateTime endDate) {
        return auctionRepository.findAuctionsCreatedBetween(startDate, endDate);
    }
    
    public Long getAuctionCountByStatus(Auction.AuctionStatus status) {
        return auctionRepository.countAuctionsByStatus(status);
    }
    
    public List<Auction> searchAuctionsByProductKeyword(String keyword) {
        return auctionRepository.findAuctionsByProductKeyword(keyword);
    }
    
    public List<Auction> getAuctionsEndingBetween(LocalDateTime startTime, LocalDateTime endTime) {
        return auctionRepository.findAuctionsEndingBetween(startTime, endTime);
    }
    
    // Business logic methods
    public List<Auction> getLiveAuctions() {
        return auctionRepository.findCurrentlyActiveAuctions(LocalDateTime.now());
    }
    
    public List<Auction> getEndingSoonAuctions(int hours) {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime endTime = now.plusHours(hours);
        return auctionRepository.findAuctionsEndingBetween(now, endTime);
    }
    
    public List<Auction> getPopularAuctions() {
        return auctionRepository.findAuctionsWithMinimumBids(5L);
    }
    
    public List<Auction> getNewAuctions() {
        LocalDateTime oneDayAgo = LocalDateTime.now().minusDays(1);
        return auctionRepository.findAuctionsCreatedBetween(oneDayAgo, LocalDateTime.now());
    }
    
    public List<Auction> getAuctionsByCategory(Long categoryId) {
        return auctionRepository.findActiveAuctionsByCategory(categoryId);
    }
    
    public Long getActiveAuctionsCount() {
        return auctionRepository.countAuctionsByStatus(Auction.AuctionStatus.ACTIVE);
    }
    
    public Long getEndedAuctionsCount() {
        return auctionRepository.countAuctionsByStatus(Auction.AuctionStatus.ENDED);
    }
}
