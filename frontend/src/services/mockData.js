export const mockRestaurants = [
  {
    id: 1,
    name: 'Spice Garden',
    description: 'Authentic Indian cuisine with traditional flavors',
    cuisineType: 'Indian',
    address: '123 Main Street, Downtown',
    phone: '555-0101',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500',
    rating: 4.5
  },
  {
    id: 2,
    name: 'Pizza Paradise',
    description: 'Fresh Italian pizzas and pasta dishes',
    cuisineType: 'Italian',
    address: '456 Oak Avenue',
    phone: '555-0102',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
    rating: 4.2
  },
  {
    id: 3,
    name: 'Dragon Wok',
    description: 'Delicious Chinese and Asian fusion',
    cuisineType: 'Chinese',
    address: '789 Pine Road',
    phone: '555-0103',
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500',
    rating: 4.0
  },
  {
    id: 4,
    name: 'Burger Barn',
    description: 'Juicy burgers and American comfort food',
    cuisineType: 'American',
    address: '321 Elm Street',
    phone: '555-0104',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    rating: 4.3
  },
  {
    id: 5,
    name: 'Sushi Master',
    description: 'Fresh Japanese sushi and sashimi',
    cuisineType: 'Japanese',
    address: '654 Maple Drive',
    phone: '555-0105',
    imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500',
    rating: 4.6
  }
];

export const mockFoodItems = {
  1: [
    { id: 1, restaurantId: 1, name: 'Butter Chicken', description: 'Tender chicken in rich tomato butter sauce', price: 450, imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300', category: 'Main Course', available: true },
    { id: 2, restaurantId: 1, name: 'Paneer Tikka', description: 'Grilled cottage cheese with spices', price: 350, imageUrl: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300', category: 'Vegetarian', available: true },
    { id: 3, restaurantId: 1, name: 'Biryani', description: 'Aromatic basmati rice with spices and meat', price: 400, imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300', category: 'Main Course', available: true },
    { id: 4, restaurantId: 1, name: 'Naan Bread', description: 'Traditional Indian flatbread', price: 50, imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300', category: 'Bread', available: true },
    { id: 5, restaurantId: 1, name: 'Samosa', description: 'Crispy pastry with spiced potato filling', price: 80, imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300', category: 'Appetizer', available: true }
  ],
  2: [
    { id: 6, restaurantId: 2, name: 'Margherita Pizza', description: 'Classic pizza with tomato, mozzarella, and basil', price: 350, imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300', category: 'Pizza', available: true },
    { id: 7, restaurantId: 2, name: 'Pepperoni Pizza', description: 'Pizza loaded with pepperoni and cheese', price: 450, imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300', category: 'Pizza', available: true },
    { id: 8, restaurantId: 2, name: 'Spaghetti Carbonara', description: 'Creamy pasta with bacon and parmesan', price: 400, imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=300', category: 'Pasta', available: true },
    { id: 9, restaurantId: 2, name: 'Garlic Bread', description: 'Toasted bread with garlic butter', price: 120, imageUrl: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=300', category: 'Appetizer', available: true },
    { id: 10, restaurantId: 2, name: 'Tiramisu', description: 'Classic Italian dessert', price: 200, imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300', category: 'Dessert', available: true }
  ],
  3: [
    { id: 11, restaurantId: 3, name: 'Kung Pao Chicken', description: 'Spicy chicken with peanuts and vegetables', price: 400, imageUrl: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300', category: 'Main Course', available: true },
    { id: 12, restaurantId: 3, name: 'Fried Rice', description: 'Stir-fried rice with vegetables and egg', price: 250, imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300', category: 'Rice', available: true },
    { id: 13, restaurantId: 3, name: 'Spring Rolls', description: 'Crispy rolls with vegetable filling', price: 180, imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=300', category: 'Appetizer', available: true },
    { id: 14, restaurantId: 3, name: 'Sweet and Sour Pork', description: 'Pork in tangy sweet sauce', price: 420, imageUrl: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300', category: 'Main Course', available: true },
    { id: 15, restaurantId: 3, name: 'Wonton Soup', description: 'Clear soup with dumplings', price: 200, imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300', category: 'Soup', available: true }
  ],
  4: [
    { id: 16, restaurantId: 4, name: 'Classic Burger', description: 'Beef patty with lettuce, tomato, and cheese', price: 320, imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300', category: 'Burger', available: true },
    { id: 17, restaurantId: 4, name: 'Bacon Burger', description: 'Burger with crispy bacon and special sauce', price: 380, imageUrl: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300', category: 'Burger', available: true },
    { id: 18, restaurantId: 4, name: 'Cheese Fries', description: 'Crispy fries loaded with melted cheese', price: 180, imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300', category: 'Sides', available: true },
    { id: 19, restaurantId: 4, name: 'Onion Rings', description: 'Crispy battered onion rings', price: 150, imageUrl: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=300', category: 'Sides', available: true },
    { id: 20, restaurantId: 4, name: 'Milkshake', description: 'Creamy vanilla milkshake', price: 150, imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300', category: 'Drink', available: true }
  ],
  5: [
    { id: 21, restaurantId: 5, name: 'Salmon Nigiri', description: 'Fresh salmon on seasoned rice', price: 280, imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300', category: 'Sushi', available: true },
    { id: 22, restaurantId: 5, name: 'California Roll', description: 'Crab, avocado, and cucumber roll', price: 380, imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300', category: 'Sushi', available: true },
    { id: 23, restaurantId: 5, name: 'Tuna Sashimi', description: 'Fresh sliced tuna', price: 450, imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300', category: 'Sashimi', available: true },
    { id: 24, restaurantId: 5, name: 'Miso Soup', description: 'Traditional Japanese soup', price: 120, imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300', category: 'Soup', available: true },
    { id: 25, restaurantId: 5, name: 'Green Tea Ice Cream', description: 'Japanese green tea flavored ice cream', price: 180, imageUrl: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=300', category: 'Dessert', available: true }
  ]
};
