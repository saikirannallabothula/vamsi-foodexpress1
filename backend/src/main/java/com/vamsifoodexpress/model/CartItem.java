package com.vamsifoodexpress.model;

import jakarta.persistence.*;

@Entity
@Table(name = "cart_items")
public class CartItem {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cart_id", nullable = false)
    private Cart cart;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "food_item_id", nullable = false)
    private FoodItem foodItem;
    
    private Integer quantity;
    
    public CartItem() {
        this.quantity = 1;
    }
    
    public CartItem(Cart cart, FoodItem foodItem) {
        this();
        this.cart = cart;
        this.foodItem = foodItem;
    }
    
    public CartItem(Cart cart, FoodItem foodItem, Integer quantity) {
        this.cart = cart;
        this.foodItem = foodItem;
        this.quantity = quantity;
    }
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Cart getCart() { return cart; }
    public void setCart(Cart cart) { this.cart = cart; }
    
    public FoodItem getFoodItem() { return foodItem; }
    public void setFoodItem(FoodItem foodItem) { this.foodItem = foodItem; }
    
    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
}
