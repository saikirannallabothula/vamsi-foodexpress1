package com.vamsifoodexpress.controller;

import com.vamsifoodexpress.model.FoodItem;
import com.vamsifoodexpress.service.RestaurantService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/food")
@CrossOrigin(origins = "http://localhost:3000")
public class FoodController {
    
    private final RestaurantService restaurantService;
    
    public FoodController(RestaurantService restaurantService) {
        this.restaurantService = restaurantService;
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<FoodItem>> searchFood(@RequestParam String query) {
        return ResponseEntity.ok(restaurantService.searchFood(query));
    }
    
    @PostMapping
    public ResponseEntity<FoodItem> addFoodItem(@RequestParam Long restaurantId, @RequestBody FoodItem foodItem) {
        return ResponseEntity.ok(restaurantService.addFoodItem(restaurantId, foodItem));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<FoodItem> updateFoodItem(@PathVariable Long id, @RequestBody FoodItem foodItem) {
        return ResponseEntity.ok(restaurantService.updateFoodItem(id, foodItem));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteFoodItem(@PathVariable Long id) {
        restaurantService.deleteFoodItem(id);
        return ResponseEntity.ok("Food item deleted successfully");
    }
}
