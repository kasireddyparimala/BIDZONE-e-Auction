package com.example.springapp.Repository;

import com.example.springapp.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Basic queries
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    
    // JPQL Queries
    @Query("SELECT u FROM User u WHERE u.username LIKE %:keyword% OR u.email LIKE %:keyword%")
    List<User> findByUsernameOrEmailContaining(@Param("keyword") String keyword);
    
    @Query("SELECT u FROM User u WHERE u.id IN (SELECT DISTINCT p.seller.id FROM Product p)")
    List<User> findUsersWhoAreSellers();
    
    @Query("SELECT u FROM User u WHERE u.id IN (SELECT DISTINCT b.bidder.id FROM Bid b)")
    List<User> findUsersWhoAreBidders();
    
    @Query("SELECT u FROM User u WHERE u.id IN (SELECT DISTINCT b.bidder.id FROM Bid b WHERE b.auction.id = :auctionId)")
    List<User> findBiddersByAuction(@Param("auctionId") Long auctionId);
    
    @Query("SELECT u FROM User u WHERE u.id NOT IN (SELECT DISTINCT p.seller.id FROM Product p WHERE p.seller IS NOT NULL)")
    List<User> findUsersWhoNeverSold();
    
    @Query("SELECT u FROM User u WHERE u.id NOT IN (SELECT DISTINCT b.bidder.id FROM Bid b WHERE b.bidder IS NOT NULL)")
    List<User> findUsersWhoNeverBid();
}
