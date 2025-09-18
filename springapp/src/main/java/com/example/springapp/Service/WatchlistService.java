package com.example.springapp.Service;

import com.example.springapp.Model.Watchlist;
import com.example.springapp.Model.Auction;
import com.example.springapp.Model.User;
import com.example.springapp.Repository.WatchlistRepository;
import com.example.springapp.Repository.AuctionRepository;
import com.example.springapp.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class WatchlistService {
    
    @Autowired
    private WatchlistRepository watchlistRepository;
    
    @Autowired
    private AuctionRepository auctionRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    // Basic CRUD operations
    public List<Watchlist> getAllWatchlists() {
        return watchlistRepository.findAll();
    }
    
    public Optional<Watchlist> getWatchlistById(Long id) {
        return watchlistRepository.findById(id);
    }
    
    public Optional<Watchlist> getWatchlistByUserAndAuction(Long userId, Long auctionId) {
        return watchlistRepository.findByUserIdAndAuctionId(userId, auctionId);
    }
    
    public Watchlist createWatchlist(Watchlist watchlist) {
        return watchlistRepository.save(watchlist);
    }
    
    public Watchlist updateWatchlist(Long id, Watchlist watchlistDetails) {
        Optional<Watchlist> watchlistOptional = watchlistRepository.findById(id);
        if (watchlistOptional.isPresent()) {
            Watchlist watchlist = watchlistOptional.get();
            watchlist.setUser(watchlistDetails.getUser());
            watchlist.setAuction(watchlistDetails.getAuction());
            watchlist.setMaxBidAmount(watchlistDetails.getMaxBidAmount());
            watchlist.setAutoBidEnabled(watchlistDetails.getAutoBidEnabled());
            watchlist.setNotificationEnabled(watchlistDetails.getNotificationEnabled());
            return watchlistRepository.save(watchlist);
        }
        return null;
    }
    
    public boolean deleteWatchlist(Long id) {
        if (watchlistRepository.existsById(id)) {
            watchlistRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    // User-based queries
    public List<Watchlist> getWatchlistsByUser(Long userId) {
        return watchlistRepository.findByUserId(userId);
    }
    
    public List<Watchlist> getWatchlistsByAuction(Long auctionId) {
        return watchlistRepository.findByAuctionId(auctionId);
    }
    
    public List<Watchlist> getAutoBidWatchlistsByUser(Long userId) {
        return watchlistRepository.findAutoBidWatchlistsByUser(userId);
    }
    
    public List<Watchlist> getNotificationEnabledWatchlistsByUser(Long userId) {
        return watchlistRepository.findNotificationEnabledWatchlistsByUser(userId);
    }
    
    public List<Watchlist> getAutoBidWatchlistsByAuction(Long auctionId) {
        return watchlistRepository.findAutoBidWatchlistsByAuction(auctionId);
    }
    
    public List<Watchlist> getWatchlistsWithMaxBidByUser(Long userId) {
        return watchlistRepository.findWatchlistsWithMaxBidByUser(userId);
    }
    
    public List<Watchlist> getWatchlistsWithMinBidByUser(Long userId, Double minAmount) {
        return watchlistRepository.findWatchlistsWithMinBidByUser(userId, minAmount);
    }
    
    // Advanced JPQL-based methods
    public List<Watchlist> getWatchlistsForActiveAuctions() {
        return watchlistRepository.findWatchlistsForActiveAuctions();
    }
    
    public List<Watchlist> getWatchlistsForCompletedAuctions() {
        return watchlistRepository.findWatchlistsForCompletedAuctions();
    }
    
    public List<Watchlist> getWatchlistsCreatedBetween(LocalDateTime startDate, LocalDateTime endDate) {
        return watchlistRepository.findWatchlistsCreatedBetween(startDate, endDate);
    }
    
    public Long getWatchlistCountByUser(Long userId) {
        return watchlistRepository.countWatchlistsByUser(userId);
    }
    
    public Long getWatchlistCountByAuction(Long auctionId) {
        return watchlistRepository.countWatchlistsByAuction(auctionId);
    }
    
    public List<Watchlist> getWatchlistsByUserOrderByDateDesc(Long userId) {
        return watchlistRepository.findWatchlistsByUserOrderByDateDesc(userId);
    }
    
    public List<Watchlist> getWatchlistsByAuctionOrderByDateDesc(Long auctionId) {
        return watchlistRepository.findWatchlistsByAuctionOrderByDateDesc(auctionId);
    }
    
    public List<Watchlist> getActiveWatchlistsByUser(Long userId) {
        return watchlistRepository.findActiveWatchlistsByUser(userId, LocalDateTime.now());
    }
    
    public List<Watchlist> getExpiredWatchlistsByUser(Long userId) {
        return watchlistRepository.findExpiredWatchlistsByUser(userId, LocalDateTime.now());
    }
    
    public List<Watchlist> getWatchlistsForAuctionsEndingBetween(LocalDateTime startTime, LocalDateTime endTime) {
        return watchlistRepository.findWatchlistsForAuctionsEndingBetween(startTime, endTime);
    }
    
    public List<Watchlist> getWatchlistsByUserAndCategory(Long userId, Long categoryId) {
        return watchlistRepository.findWatchlistsByUserAndCategory(userId, categoryId);
    }
    
    public List<Watchlist> getWatchlistsByUserAndSeller(Long userId, Long sellerId) {
        return watchlistRepository.findWatchlistsByUserAndSeller(userId, sellerId);
    }
    
    public List<Watchlist> getAutoBidWatchlistsWithMaxBid() {
        return watchlistRepository.findAutoBidWatchlistsWithMaxBid();
    }
    
    public List<Watchlist> getWatchlistsByUserAndProductKeyword(Long userId, String keyword) {
        return watchlistRepository.findWatchlistsByUserAndProductKeyword(userId, keyword);
    }
    
    public List<Watchlist> getWatchlistsByUserAndMinBid(Long userId, Double minBid) {
        return watchlistRepository.findWatchlistsByUserAndMinBid(userId, minBid);
    }
    
    public List<Watchlist> getWatchlistsByUserAndMaxBid(Long userId, Double maxBid) {
        return watchlistRepository.findWatchlistsByUserAndMaxBid(userId, maxBid);
    }
    
    public List<Watchlist> getWatchlistsByUserForAuctionsWithReserve(Long userId) {
        return watchlistRepository.findWatchlistsByUserForAuctionsWithReserve(userId);
    }
    
    public List<Watchlist> getWatchlistsByUserForAuctionsWithoutReserve(Long userId) {
        return watchlistRepository.findWatchlistsByUserForAuctionsWithoutReserve(userId);
    }
    
    // Business logic methods
    public Watchlist addToWatchlist(Long userId, Long auctionId) {
        Optional<User> userOpt = userRepository.findById(userId);
        Optional<Auction> auctionOpt = auctionRepository.findById(auctionId);
        
        if (userOpt.isPresent() && auctionOpt.isPresent()) {
            // Check if already in watchlist
            Optional<Watchlist> existingWatchlist = watchlistRepository.findByUserIdAndAuctionId(userId, auctionId);
            if (existingWatchlist.isPresent()) {
                return existingWatchlist.get();
            }
            
            Watchlist watchlist = new Watchlist(userOpt.get(), auctionOpt.get());
            return watchlistRepository.save(watchlist);
        }
        return null;
    }
    
    public boolean removeFromWatchlist(Long userId, Long auctionId) {
        Optional<Watchlist> watchlistOpt = watchlistRepository.findByUserIdAndAuctionId(userId, auctionId);
        if (watchlistOpt.isPresent()) {
            watchlistRepository.delete(watchlistOpt.get());
            return true;
        }
        return false;
    }
    
    public boolean isInWatchlist(Long userId, Long auctionId) {
        return watchlistRepository.findByUserIdAndAuctionId(userId, auctionId).isPresent();
    }
    
    public Watchlist updateAutoBidSettings(Long userId, Long auctionId, Double maxBidAmount, Boolean autoBidEnabled) {
        Optional<Watchlist> watchlistOpt = watchlistRepository.findByUserIdAndAuctionId(userId, auctionId);
        if (watchlistOpt.isPresent()) {
            Watchlist watchlist = watchlistOpt.get();
            watchlist.setMaxBidAmount(maxBidAmount);
            watchlist.setAutoBidEnabled(autoBidEnabled);
            return watchlistRepository.save(watchlist);
        }
        return null;
    }
    
    public Watchlist updateNotificationSettings(Long userId, Long auctionId, Boolean notificationEnabled) {
        Optional<Watchlist> watchlistOpt = watchlistRepository.findByUserIdAndAuctionId(userId, auctionId);
        if (watchlistOpt.isPresent()) {
            Watchlist watchlist = watchlistOpt.get();
            watchlist.setNotificationEnabled(notificationEnabled);
            return watchlistRepository.save(watchlist);
        }
        return null;
    }
    
    public List<Watchlist> getEndingSoonWatchlists(Long userId, int hours) {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime endTime = now.plusHours(hours);
        return watchlistRepository.findWatchlistsForAuctionsEndingBetween(now, endTime)
                .stream()
                .filter(w -> w.getUser().getId().equals(userId))
                .toList();
    }
    
    public List<Watchlist> getPopularWatchlists() {
        return watchlistRepository.findWatchlistsForActiveAuctions()
                .stream()
                .filter(w -> watchlistRepository.countWatchlistsByAuction(w.getAuction().getId()) >= 5)
                .toList();
    }
    
    public Long getTotalWatchlistsCount() {
        return watchlistRepository.count();
    }
    
    public Long getActiveWatchlistsCount() {
        return (long) getWatchlistsForActiveAuctions().size();
    }
    
    public Long getAutoBidWatchlistsCount() {
        return (long) getAutoBidWatchlistsWithMaxBid().size();
    }
    
    public List<Watchlist> getWatchlistsNeedingNotification() {
        return getWatchlistsForAuctionsEndingBetween(LocalDateTime.now(), LocalDateTime.now().plusHours(24))
                .stream()
                .filter(Watchlist::getNotificationEnabled)
                .toList();
    }
}

