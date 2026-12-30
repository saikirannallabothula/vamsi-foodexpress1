package com.vamsifoodexpress.service;

import com.vamsifoodexpress.dto.CartRequest;
import com.vamsifoodexpress.model.Cart;
import com.vamsifoodexpress.model.CartItem;
import com.vamsifoodexpress.model.FoodItem;
import com.vamsifoodexpress.model.User;
import com.vamsifoodexpress.repository.CartItemRepository;
import com.vamsifoodexpress.repository.CartRepository;
import com.vamsifoodexpress.repository.FoodItemRepository;
import com.vamsifoodexpress.repository.UserRepository;
import com.vamsifoodexpress.security.UserPrincipal;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CartService {
    
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final FoodItemRepository foodItemRepository;
    private final UserRepository userRepository;
    
    public CartService(CartRepository cartRepository, CartItemRepository cartItemRepository, 
                      FoodItemRepository foodItemRepository, UserRepository userRepository) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.foodItemRepository = foodItemRepository;
        this.userRepository = userRepository;
    }
    
    public Cart getUserCart(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        return cartRepository.findByUserId(userPrincipal.getId())
                .orElseGet(() -> {
                    User user = userRepository.findById(userPrincipal.getId()).orElse(null);
                    Cart cart = new Cart(user);
                    return cartRepository.save(cart);
                });
    }
    
    public Cart addToCart(Authentication authentication, CartRequest request) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findById(userPrincipal.getId()).orElse(null);
        Cart cart = cartRepository.findByUserId(userPrincipal.getId())
                .orElseGet(() -> {
                    Cart newCart = new Cart(user);
                    return cartRepository.save(newCart);
                });
        
        FoodItem foodItem = foodItemRepository.findById(request.getFoodItemId())
                .orElseThrow(() -> new RuntimeException("Food item not found"));
        
        CartItem existingItem = cart.getItems().stream()
                .filter(item -> item.getFoodItem().getId().equals(request.getFoodItemId()))
                .findFirst()
                .orElse(null);
        
        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + (request.getQuantity() != null ? request.getQuantity() : 1));
            cartItemRepository.save(existingItem);
        } else {
            CartItem cartItem = new CartItem(cart, foodItem, request.getQuantity() != null ? request.getQuantity() : 1);
            cart.getItems().add(cartItem);
            cartItemRepository.save(cartItem);
        }
        
        return cartRepository.save(cart);
    }
    
    public Cart removeFromCart(Authentication authentication, Long itemId) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        Cart cart = cartRepository.findByUserId(userPrincipal.getId())
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
        
        cart.getItems().remove(item);
        cartItemRepository.delete(item);
        
        return cartRepository.save(cart);
    }
    
    public Cart increaseQuantity(Authentication authentication, Long itemId) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        Cart cart = cartRepository.findByUserId(userPrincipal.getId())
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
        
        item.setQuantity(item.getQuantity() + 1);
        cartItemRepository.save(item);
        
        return cartRepository.save(cart);
    }
    
    public Cart decreaseQuantity(Authentication authentication, Long itemId) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        Cart cart = cartRepository.findByUserId(userPrincipal.getId())
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
        
        if (item.getQuantity() > 1) {
            item.setQuantity(item.getQuantity() - 1);
            cartItemRepository.save(item);
        } else {
            cart.getItems().remove(item);
            cartItemRepository.delete(item);
        }
        
        return cartRepository.save(cart);
    }
}
