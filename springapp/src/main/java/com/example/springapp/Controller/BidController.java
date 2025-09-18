package com.example.springapp.Controller;

import com.example.springapp.Model.Bid;
import com.example.springapp.Service.BidService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/bids")
@CrossOrigin(origins = "*")
public class BidController {
    
    @Autowired
    private BidService bidService;
    
    @GetMapping
    public List<Bid> getAllBids() {
        return bidService.getAllBids();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Bid> getBidById(@PathVariable Long id) {
        Optional<Bid> bid = bidService.getBidById(id);
        return bid.map(ResponseEntity::ok)
                 .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<Bid> createBid(@Valid @RequestBody Bid bid) {
        Bid createdBid = bidService.createBid(bid);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdBid);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Bid> updateBid(@PathVariable Long id, @Valid @RequestBody Bid bidDetails) {
        Bid updatedBid = bidService.updateBid(id, bidDetails);
        if (updatedBid != null) {
            return ResponseEntity.ok(updatedBid);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBid(@PathVariable Long id) {
        boolean deleted = bidService.deleteBid(id);
        if (deleted) {
            return ResponseEntity.ok("Bid deleted successfully");
        }
        return ResponseEntity.notFound().build();
    }
    
    @GetMapping("/auction/{auctionId}")
    public List<Bid> getBidsByAuction(@PathVariable Long auctionId) {
        return bidService.getBidsByAuction(auctionId);
    }
    
    @GetMapping("/bidder/{bidderId}")
    public List<Bid> getBidsByBidder(@PathVariable Long bidderId) {
        return bidService.getBidsByBidder(bidderId);
    }
    
    @GetMapping("/winning")
    public List<Bid> getWinningBids() {
        return bidService.getWinningBids();
    }
}
