package com.vamsifoodexpress.service;

import com.vamsifoodexpress.model.FoodItem;
import com.vamsifoodexpress.model.Restaurant;
import com.vamsifoodexpress.repository.FoodItemRepository;
import com.vamsifoodexpress.repository.RestaurantRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RestaurantService {
    
    private final RestaurantRepository restaurantRepository;
    private final FoodItemRepository foodItemRepository;
    
    public RestaurantService(RestaurantRepository restaurantRepository, FoodItemRepository foodItemRepository) {
        this.restaurantRepository = restaurantRepository;
        this.foodItemRepository = foodItemRepository;
    }
    
    public List<Restaurant> getAllRestaurants() {
        return restaurantRepository.findAll();
    }
    
    public Restaurant getRestaurantById(Long id) {
        return restaurantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));
    }
    
    public List<FoodItem> getRestaurantMenu(Long restaurantId) {
        return foodItemRepository.findByRestaurantId(restaurantId);
    }
    
    public List<Restaurant> searchRestaurants(String query) {
        return restaurantRepository.search(query);
    }
    
    public List<FoodItem> searchFood(String query) {
        return foodItemRepository.search(query);
    }
    
    public Restaurant createRestaurant(Restaurant restaurant) {
        return restaurantRepository.save(restaurant);
    }
    
    public Restaurant updateRestaurant(Long id, Restaurant restaurant) {
        Restaurant existing = getRestaurantById(id);
        
        if (restaurant.getName() != null) existing.setName(restaurant.getName());
        if (restaurant.getDescription() != null) existing.setDescription(restaurant.getDescription());
        if (restaurant.getCuisineType() != null) existing.setCuisineType(restaurant.getCuisineType());
        if (restaurant.getAddress() != null) existing.setAddress(restaurant.getAddress());
        if (restaurant.getPhone() != null) existing.setPhone(restaurant.getPhone());
        if (restaurant.getImageUrl() != null) existing.setImageUrl(restaurant.getImageUrl());
        if (restaurant.getRating() != null) existing.setRating(restaurant.getRating());
        
        return restaurantRepository.save(existing);
    }
    
    public FoodItem addFoodItem(Long restaurantId, FoodItem foodItem) {
        Restaurant restaurant = getRestaurantById(restaurantId);
        foodItem.setRestaurant(restaurant);
        return foodItemRepository.save(foodItem);
    }
    
    public FoodItem updateFoodItem(Long id, FoodItem foodItem) {
        FoodItem existing = foodItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Food item not found"));
        
        if (foodItem.getName() != null) existing.setName(foodItem.getName());
        if (foodItem.getDescription() != null) existing.setDescription(foodItem.getDescription());
        if (foodItem.getPrice() != null) existing.setPrice(foodItem.getPrice());
        if (foodItem.getImageUrl() != null) existing.setImageUrl(foodItem.getImageUrl());
        if (foodItem.getCategory() != null) existing.setCategory(foodItem.getCategory());
        if (foodItem.getAvailable() != null) existing.setAvailable(foodItem.getAvailable());
        
        return foodItemRepository.save(existing);
    }
    
    public void deleteFoodItem(Long id) {
        foodItemRepository.deleteById(id);
    }
}
