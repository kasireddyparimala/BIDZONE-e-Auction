package com.example.springapp.Controller;

import com.example.springapp.Model.Auction;
import com.example.springapp.Service.AuctionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/auctions")
@CrossOrigin(origins = "*")
public class AuctionController {
    
    @Autowired
    private AuctionService auctionService;
    
    @GetMapping
    public List<Auction> getAllAuctions() {
        return auctionService.getAllAuctions();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Auction> getAuctionById(@PathVariable Long id) {
        Optional<Auction> auction = auctionService.getAuctionById(id);
        return auction.map(ResponseEntity::ok)
                     .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<Auction> createAuction(@Valid @RequestBody Auction auction) {
        Auction createdAuction = auctionService.createAuction(auction);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdAuction);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Auction> updateAuction(@PathVariable Long id, @Valid @RequestBody Auction auctionDetails) {
        Auction updatedAuction = auctionService.updateAuction(id, auctionDetails);
        if (updatedAuction != null) {
            return ResponseEntity.ok(updatedAuction);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAuction(@PathVariable Long id) {
        boolean deleted = auctionService.deleteAuction(id);
        if (deleted) {
            return ResponseEntity.ok("Auction deleted successfully");
        }
        return ResponseEntity.notFound().build();
    }
    
    @GetMapping("/active")
    public List<Auction> getActiveAuctions() {
        return auctionService.getActiveAuctions();
    }
    
    @GetMapping("/product/{productId}")
    public ResponseEntity<Auction> getAuctionByProduct(@PathVariable Long productId) {
        Optional<Auction> auction = auctionService.getAuctionByProduct(productId);
        return auction.map(ResponseEntity::ok)
                     .orElse(ResponseEntity.notFound().build());
    }
}
