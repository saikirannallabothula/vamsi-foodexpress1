-- Sample Restaurants
INSERT INTO restaurants (name, description, cuisine_type, address, phone, image_url, rating, created_at) VALUES
('Spice Garden', 'Authentic Indian cuisine with traditional flavors', 'Indian', '123 Main Street, Downtown', '555-0101', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500', 4.5, CURRENT_TIMESTAMP),
('Pizza Paradise', 'Fresh Italian pizzas and pasta dishes', 'Italian', '456 Oak Avenue', '555-0102', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500', 4.2, CURRENT_TIMESTAMP),
('Dragon Wok', 'Delicious Chinese and Asian fusion', 'Chinese', '789 Pine Road', '555-0103', 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500', 4.0, CURRENT_TIMESTAMP),
('Burger Barn', 'Juicy burgers and American comfort food', 'American', '321 Elm Street', '555-0104', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', 4.3, CURRENT_TIMESTAMP),
('Sushi Master', 'Fresh Japanese sushi and sashimi', 'Japanese', '654 Maple Drive', '555-0105', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500', 4.6, CURRENT_TIMESTAMP);

-- Sample Food Items for Spice Garden (ID 1)
INSERT INTO food_items (restaurant_id, name, description, price, image_url, category, available, created_at) VALUES
(1, 'Butter Chicken', 'Tender chicken in rich tomato butter sauce', 450.00, 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300', 'Main Course', true, CURRENT_TIMESTAMP),
(1, 'Paneer Tikka', 'Grilled cottage cheese with spices', 350.00, 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300', 'Vegetarian', true, CURRENT_TIMESTAMP),
(1, 'Biryani', 'Aromatic basmati rice with spices and meat', 400.00, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300', 'Main Course', true, CURRENT_TIMESTAMP),
(1, 'Naan Bread', 'Traditional Indian flatbread', 50.00, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300', 'Bread', true, CURRENT_TIMESTAMP),
(1, 'Samosa', 'Crispy pastry with spiced potato filling', 80.00, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300', 'Appetizer', true, CURRENT_TIMESTAMP);

-- Sample Food Items for Pizza Paradise (ID 2)
INSERT INTO food_items (restaurant_id, name, description, price, image_url, category, available, created_at) VALUES
(2, 'Margherita Pizza', 'Classic pizza with tomato, mozzarella, and basil', 350.00, 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300', 'Pizza', true, CURRENT_TIMESTAMP),
(2, 'Pepperoni Pizza', 'Pizza loaded with pepperoni and cheese', 450.00, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300', 'Pizza', true, CURRENT_TIMESTAMP),
(2, 'Spaghetti Carbonara', 'Creamy pasta with bacon and parmesan', 400.00, 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=300', 'Pasta', true, CURRENT_TIMESTAMP),
(2, 'Garlic Bread', 'Toasted bread with garlic butter', 120.00, 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=300', 'Appetizer', true, CURRENT_TIMESTAMP),
(2, 'Tiramisu', 'Classic Italian dessert', 200.00, 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300', 'Dessert', true, CURRENT_TIMESTAMP);

-- Sample Food Items for Dragon Wok (ID 3)
INSERT INTO food_items (restaurant_id, name, description, price, image_url, category, available, created_at) VALUES
(3, 'Kung Pao Chicken', 'Spicy chicken with peanuts and vegetables', 400.00, 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300', 'Main Course', true, CURRENT_TIMESTAMP),
(3, 'Fried Rice', 'Stir-fried rice with vegetables and egg', 250.00, 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300', 'Rice', true, CURRENT_TIMESTAMP),
(3, 'Spring Rolls', 'Crispy rolls with vegetable filling', 180.00, 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=300', 'Appetizer', true, CURRENT_TIMESTAMP),
(3, 'Sweet and Sour Pork', 'Pork in tangy sweet sauce', 420.00, 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300', 'Main Course', true, CURRENT_TIMESTAMP),
(3, 'Wonton Soup', 'Clear soup with dumplings', 200.00, 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300', 'Soup', true, CURRENT_TIMESTAMP);

-- Sample Food Items for Burger Barn (ID 4)
INSERT INTO food_items (restaurant_id, name, description, price, image_url, category, available, created_at) VALUES
(4, 'Classic Burger', 'Beef patty with lettuce, tomato, and cheese', 320.00, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300', 'Burger', true, CURRENT_TIMESTAMP),
(4, 'Bacon Burger', 'Burger with crispy bacon and special sauce', 380.00, 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300', 'Burger', true, CURRENT_TIMESTAMP),
(4, 'Cheese Fries', 'Crispy fries loaded with melted cheese', 180.00, 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300', 'Sides', true, CURRENT_TIMESTAMP),
(4, 'Onion Rings', 'Crispy battered onion rings', 150.00, 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=300', 'Sides', true, CURRENT_TIMESTAMP),
(4, 'Milkshake', 'Creamy vanilla milkshake', 150.00, 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300', 'Drink', true, CURRENT_TIMESTAMP);

-- Sample Food Items for Sushi Master (ID 5)
INSERT INTO food_items (restaurant_id, name, description, price, image_url, category, available, created_at) VALUES
(5, 'Salmon Nigiri', 'Fresh salmon on seasoned rice', 280.00, 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300', 'Sushi', true, CURRENT_TIMESTAMP),
(5, 'California Roll', 'Crab, avocado, and cucumber roll', 380.00, 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300', 'Sushi', true, CURRENT_TIMESTAMP),
(5, 'Tuna Sashimi', 'Fresh sliced tuna', 450.00, 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300', 'Sashimi', true, CURRENT_TIMESTAMP),
(5, 'Miso Soup', 'Traditional Japanese soup', 120.00, 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300', 'Soup', true, CURRENT_TIMESTAMP),
(5, 'Green Tea Ice Cream', 'Japanese green tea flavored ice cream', 180.00, 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=300', 'Dessert', true, CURRENT_TIMESTAMP);
