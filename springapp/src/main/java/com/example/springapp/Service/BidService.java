package com.example.springapp.Service;

import com.example.springapp.Model.Bid;
import com.example.springapp.Repository.BidRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class BidService {
    
    @Autowired
    private BidRepository bidRepository;
    
    // Basic CRUD operations
    public List<Bid> getAllBids() {
        return bidRepository.findAll();
    }
    
    public Optional<Bid> getBidById(Long id) {
        return bidRepository.findById(id);
    }
    
    public Bid createBid(Bid bid) {
        return bidRepository.save(bid);
    }
    
    public Bid updateBid(Long id, Bid bidDetails) {
        Optional<Bid> bidOptional = bidRepository.findById(id);
        if (bidOptional.isPresent()) {
            Bid bid = bidOptional.get();
            bid.setAuction(bidDetails.getAuction());
            bid.setBidder(bidDetails.getBidder());
            bid.setBidAmount(bidDetails.getBidAmount());
            bid.setStatus(bidDetails.getStatus());
            bid.setIsWinningBid(bidDetails.getIsWinningBid());
            return bidRepository.save(bid);
        }
        return null;
    }
    
    public boolean deleteBid(Long id) {
        if (bidRepository.existsById(id)) {
            bidRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<Bid> getBidsByAuction(Long auctionId) {
        return bidRepository.findByAuctionId(auctionId);
    }
    
    public List<Bid> getBidsByBidder(Long bidderId) {
        return bidRepository.findByBidderId(bidderId);
    }
    
    public List<Bid> getWinningBids() {
        return bidRepository.findByIsWinningBidTrue();
    }
    
    // Advanced JPQL-based methods
    public List<Bid> getHighestBidsByAuction(Long auctionId) {
        return bidRepository.findHighestBidsByAuction(auctionId);
    }
    
    public List<Bid> getActiveBidsByBidder(Long bidderId) {
        return bidRepository.findActiveBidsByBidder(bidderId);
    }
    
    public List<Bid> getBidsByAuctionAndMinAmount(Long auctionId, BigDecimal minAmount) {
        return bidRepository.findBidsByAuctionAndMinAmount(auctionId, minAmount);
    }
    
    public List<Bid> getBidsBetweenTime(LocalDateTime startTime, LocalDateTime endTime) {
        return bidRepository.findBidsBetweenTime(startTime, endTime);
    }
    
    public List<Bid> getBidsOnSellerProducts(Long sellerId) {
        return bidRepository.findBidsOnSellerProducts(sellerId);
    }
    
    public List<Bid> getActiveBidsByBidderOnActiveAuctions(Long bidderId) {
        return bidRepository.findActiveBidsByBidderOnActiveAuctions(bidderId);
    }
    
    public List<Bid> getBidsByAuctionOrderByAmountAndTime(Long auctionId) {
        return bidRepository.findBidsByAuctionOrderByAmountAndTime(auctionId);
    }
    
    public Long getBidCountByAuction(Long auctionId) {
        return bidRepository.countBidsByAuction(auctionId);
    }
    
    public Long getBidCountByBidder(Long bidderId) {
        return bidRepository.countBidsByBidder(bidderId);
    }
    
    public BigDecimal getMaxBidAmountByAuction(Long auctionId) {
        return bidRepository.getMaxBidAmountByAuction(auctionId);
    }
    
    public BigDecimal getAverageBidAmountByAuction(Long auctionId) {
        return bidRepository.getAverageBidAmountByAuction(auctionId);
    }
    
    public List<Bid> getWinningBidsByBidder(Long bidderId) {
        return bidRepository.findWinningBidsByBidder(bidderId);
    }
    
    public List<Bid> getOutbidBidsByBidder(Long bidderId) {
        return bidRepository.findOutbidBidsByBidder(bidderId);
    }
    
    public List<Bid> getActiveBidsOnExpiredAuctions(LocalDateTime currentTime) {
        return bidRepository.findActiveBidsOnExpiredAuctions(currentTime);
    }
    
    // Business logic methods
    public List<Bid> getRecentBids(int hours) {
        LocalDateTime cutoffTime = LocalDateTime.now().minusHours(hours);
        return bidRepository.findBidsBetweenTime(cutoffTime, LocalDateTime.now());
    }
    
    public List<Bid> getHighValueBids(BigDecimal threshold) {
        return bidRepository.findBidsByAuctionAndMinAmount(null, threshold);
    }
    
    public List<Bid> getTodayBids() {
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        LocalDateTime endOfDay = LocalDateTime.now().withHour(23).withMinute(59).withSecond(59);
        return bidRepository.findBidsBetweenTime(startOfDay, endOfDay);
    }
    
    public Long getTotalBidsCount() {
        return bidRepository.count();
    }
    
    public List<Bid> getCompetitiveBids(Long auctionId) {
        return bidRepository.findBidsByAuctionOrderByAmountAndTime(auctionId);
    }
}
