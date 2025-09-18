package com.example.springapp.Service;

import com.example.springapp.Model.User;
import com.example.springapp.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    // Basic CRUD operations
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }
    
    public Optional<User> getUserByUsername(String username) {
        return userRepository.findByUsername(username);
    }
    
    public User createUser(User user) {
        return userRepository.save(user);
    }
    
    public User updateUser(Long id, User userDetails) {
        Optional<User> userOptional = userRepository.findById(id);
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            user.setUsername(userDetails.getUsername());
            user.setEmail(userDetails.getEmail());
            user.setPassword(userDetails.getPassword());
            return userRepository.save(user);
        }
        return null;
    }
    
    public boolean deleteUser(Long id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public boolean existsByUsername(String username) {
        return userRepository.existsByUsername(username);
    }
    
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }
    
    // Advanced JPQL-based methods
    public List<User> searchUsersByKeyword(String keyword) {
        return userRepository.findByUsernameOrEmailContaining(keyword);
    }
    
    public List<User> getUsersCreatedBetween(LocalDateTime startDate, LocalDateTime endDate) {
        return userRepository.findUsersCreatedBetween(startDate, endDate);
    }
    
    public List<User> getUsersWhoAreSellers() {
        return userRepository.findUsersWhoAreSellers();
    }
    
    public List<User> getUsersWhoAreBidders() {
        return userRepository.findUsersWhoAreBidders();
    }
    
    public List<User> getBiddersByAuction(Long auctionId) {
        return userRepository.findBiddersByAuction(auctionId);
    }
    
    public Long getUsersCreatedAfterCount(LocalDateTime date) {
        return userRepository.countUsersCreatedAfter(date);
    }
    
    public List<User> getUsersOrderByCreationDateDesc() {
        return userRepository.findUsersOrderByCreationDateDesc();
    }
    
    public List<User> getUsersWhoNeverSold() {
        return userRepository.findUsersWhoNeverSold();
    }
    
    public List<User> getUsersWhoNeverBid() {
        return userRepository.findUsersWhoNeverBid();
    }
    
    // Business logic methods
    public List<User> getActiveSellers() {
        return userRepository.findUsersWhoAreSellers();
    }
    
    public List<User> getActiveBidders() {
        return userRepository.findUsersWhoAreBidders();
    }
    
    public Long getNewUsersCountThisMonth() {
        LocalDateTime startOfMonth = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0).withSecond(0);
        return userRepository.countUsersCreatedAfter(startOfMonth);
    }
}
