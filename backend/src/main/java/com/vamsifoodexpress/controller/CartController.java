package com.vamsifoodexpress.controller;

import com.vamsifoodexpress.dto.CartRequest;
import com.vamsifoodexpress.model.Cart;
import com.vamsifoodexpress.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:3000")
public class CartController {
    
    private final CartService cartService;
    
    public CartController(CartService cartService) {
        this.cartService = cartService;
    }
    
    @GetMapping
    public ResponseEntity<Cart> getCart(Authentication authentication) {
        return ResponseEntity.ok(cartService.getUserCart(authentication));
    }
    
    @PostMapping("/add")
    public ResponseEntity<Cart> addToCart(Authentication authentication, @RequestBody CartRequest request) {
        return ResponseEntity.ok(cartService.addToCart(authentication, request));
    }
    
    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<Cart> removeFromCart(Authentication authentication, @PathVariable Long itemId) {
        return ResponseEntity.ok(cartService.removeFromCart(authentication, itemId));
    }
    
    @PutMapping("/items/{itemId}/increase")
    public ResponseEntity<Cart> increaseQuantity(Authentication authentication, @PathVariable Long itemId) {
        return ResponseEntity.ok(cartService.increaseQuantity(authentication, itemId));
    }
    
    @PutMapping("/items/{itemId}/decrease")
    public ResponseEntity<Cart> decreaseQuantity(Authentication authentication, @PathVariable Long itemId) {
        return ResponseEntity.ok(cartService.decreaseQuantity(authentication, itemId));
    }
}
