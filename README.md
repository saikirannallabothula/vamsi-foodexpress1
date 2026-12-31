# Vamsi FoodExpress

A full-stack food delivery web application built with Java Spring Boot and React, featuring a beautiful restaurant-themed UI with Indian Rupee pricing.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Sample Data](#sample-data)
- [Screenshots](#screenshots)
- [License](#license)

## 🎯 Overview

Vamsi FoodExpress is a complete food delivery application that allows users to browse restaurants, view menus, add items to cart, and manage their profile. The application uses a modern UI with a restaurant background theme and all prices are displayed in Indian Rupees (₹).

## 🛠 Tech Stack

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.2.0** - Java framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database ORM
- **H2 Database** - File-based database (no installation required)
- **Maven** - Build tool (Maven Wrapper included)
- **JWT (JSON Web Token)** - Token-based authentication
- **BCrypt** - Password encryption

### Frontend
- **React 18** - JavaScript library
- **React Router DOM 6** - Client-side routing
- **Axios** - HTTP client for API calls
- **Poppins Font** - Google Fonts typography
- **CSS3** - Styling with restaurant background theme

### Development Tools
- **Maven Wrapper** - No Maven installation needed
- **npm** - Node.js package manager
- **Git** - Version control

## ✨ Features

### Customer Module
- **User Registration** - Sign up with email, password, name, phone, and address
- **Login/Logout** - Secure authentication with JWT tokens
- **User Profile** - View and update personal information
- **Search Restaurants** - Search by name or cuisine type
- **Search Food Items** - Search dishes by name across all restaurants

### Restaurant Module
- **Restaurant Listing** - Browse all available restaurants with images and ratings
- **Restaurant Details** - View complete restaurant information (address, phone, cuisine type)
- **Food Menu** - View restaurant's food menu with images and descriptions
- **Food Categories** - Organized by categories (Main Course, Appetizer, Dessert, etc.)
- **Restaurant Ratings** - Star ratings for each restaurant

### Food Cart Module
- **Add to Cart** - Add food items to shopping cart
- **Remove from Cart** - Delete items from cart
- **Increase Quantity** - Increment item quantity
- **Decrease Quantity** - Decrement item quantity
- **Cart Total** - Automatic total calculation in Indian Rupees (₹)
- **Local Storage** - Cart persists in browser storage

### UI/UX Features
- **Restaurant Background** - Beautiful restaurant-themed background across all pages
- **Semi-transparent Cards** - Modern glass effect cards
- **Orange Theme** - Professional orange color scheme
- **Poppins Font** - Clean, modern typography
- **Responsive Design** - Works on all screen sizes
- **Smooth Transitions** - Hover effects and animations

## 📁 Project Structure

```
VamsiFoodExpress/
├── .devcontainer/              # GitHub Codespaces configuration
│   └── devcontainer.json      # Auto-setup for Java, Maven, Node
├── backend/                    # Spring Boot backend
│   ├── .mvn/                  # Maven Wrapper files
│   │   └── wrapper/
│   │       ├── maven-wrapper.jar
│   │       └── maven-wrapper.properties
│   ├── mvnw                    # Maven Wrapper script (Linux/Mac)
│   ├── mvnw.cmd                # Maven Wrapper script (Windows)
│   ├── src/main/java/com/vamsifoodexpress/
│   │   ├── config/            # Security and database configuration
│   │   │   └── SecurityConfig.java
│   │   ├── controller/        # REST API controllers
│   │   │   ├── AuthController.java
│   │   │   ├── CartController.java
│   │   │   ├── FoodController.java
│   │   │   ├── RestaurantController.java
│   │   │   └── UserController.java
│   │   ├── dto/               # Data transfer objects
│   │   │   ├── AuthRequest.java
│   │   │   ├── AuthResponse.java
│   │   │   ├── CartRequest.java
│   │   │   └── RegisterRequest.java
│   │   ├── model/             # JPA entity classes
│   │   │   ├── Cart.java
│   │   │   ├── CartItem.java
│   │   │   ├── FoodItem.java
│   │   │   ├── Restaurant.java
│   │   │   └── User.java
│   │   ├── repository/        # JPA repositories
│   │   │   ├── CartItemRepository.java
│   │   │   ├── CartRepository.java
│   │   │   ├── FoodItemRepository.java
│   │   │   ├── RestaurantRepository.java
│   │   │   └── UserRepository.java
│   │   ├── security/          # JWT and security components
│   │   │   ├── CustomUserDetailsService.java
│   │   │   ├── JwtAuthenticationFilter.java
│   │   │   ├── JwtTokenProvider.java
│   │   │   └── UserPrincipal.java
│   │   ├── service/           # Business logic layer
│   │   │   ├── AuthService.java
│   │   │   ├── CartService.java
│   │   │   ├── RestaurantService.java
│   │   │   └── UserService.java
│   │   └── VamsiFoodExpressApplication.java
│   ├── src/main/resources/
│   │   ├── application.properties  # Configuration
│   │   └── data.sql               # Sample data
│   └── pom.xml                  # Maven dependencies
├── frontend/                   # React frontend
│   ├── public/
│   │   └── index.html          # HTML template with Google Fonts
│   ├── src/
│   │   ├── components/         # React components
│   │   │   └── Navbar.js
│   │   ├── contexts/           # React context for auth
│   │   │   └── AuthContext.js
│   │   ├── pages/              # Page components
│   │   │   ├── Cart.js
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Profile.js
│   │   │   ├── Register.js
│   │   │   ├── RestaurantDetail.js
│   │   │   ├── RestaurantList.js
│   │   │   └── SearchResults.js
│   │   ├── services/           # API service
│   │   │   ├── api.js
│   │   │   └── mockData.js     # Mock data for demo
│   │   ├── App.css             # Global styles
│   │   ├── App.js              # Main React component
│   │   ├── config.js           # Environment configuration
│   │   ├── index.css           # Base styles
│   │   └── index.js            # Entry point
│   └── package.json           # Node.js dependencies
├── .gitignore                 # Git ignore rules
├── README.md                  # This file
├── start.sh                   # Start script (Linux/Mac)
└── start.bat                  # Start script (Windows)
```

## 🚀 Installation

### Prerequisites

**For Local Development:**
- Java 17 or higher
- Maven (or use included Maven Wrapper)
- Node.js (v16 or higher)
- npm

**For GitHub Codespaces (Recommended):**
- No installation needed - everything auto-configures

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project using Maven Wrapper:
   ```bash
   ./mvnw clean install
   ```

3. Run the Spring Boot application:
   ```bash
   ./mvnw spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

4. Sample data will be automatically loaded from `data.sql`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The frontend will open on `http://localhost:3000`

### Quick Start (Both Servers)

**Linux/Mac:**
```bash
./start.sh
```

**Windows:**
```bash
start.bat
```

### GitHub Codespaces Setup

1. Click "Code" → "Open with Codespaces" → "New codespace"
2. Wait for automatic setup (2-3 minutes)
3. Run `./start.sh`
4. Access the app via the forwarded port notification

## 📖 Usage

1. **Register** - Create a new account with email and password
2. **Login** - Sign in with your credentials
3. **Browse Restaurants** - View all available restaurants
4. **View Menu** - Click on a restaurant to see its food menu
5. **Add to Cart** - Click "Add to Cart" on food items
6. **Manage Cart** - Go to Cart page to adjust quantities
7. **Search** - Use the search page to find restaurants or food
8. **Update Profile** - Edit your personal information

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user (returns JWT token)
- `POST /api/auth/logout` - Logout user

### User
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile

### Restaurants
- `GET /api/restaurants` - List all restaurants
- `GET /api/restaurants/{id}` - Get restaurant details
- `GET /api/restaurants/{id}/menu` - Get restaurant menu
- `GET /api/restaurants/search?query={text}` - Search restaurants
- `POST /api/restaurants` - Create restaurant (admin)
- `PUT /api/restaurants/{id}` - Update restaurant (admin)

### Food Items
- `GET /api/food/search?query={text}` - Search food items
- `POST /api/food?restaurantId={id}` - Add food item (admin)
- `PUT /api/food/{id}` - Update food item (admin)
- `DELETE /api/food/{id}` - Delete food item (admin)

### Cart
- `GET /api/cart` - Get current user's cart
- `POST /api/cart/add` - Add item to cart
- `DELETE /api/cart/items/{itemId}` - Remove item from cart
- `PUT /api/cart/items/{itemId}/increase` - Increase item quantity
- `PUT /api/cart/items/{itemId}/decrease` - Decrease item quantity

## 🗄 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Restaurants Table
```sql
CREATE TABLE restaurants (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    cuisine_type VARCHAR(100),
    address TEXT,
    phone VARCHAR(20),
    image_url VARCHAR(500),
    rating DECIMAL(3,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Food Items Table
```sql
CREATE TABLE food_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    restaurant_id BIGINT NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(500),
    category VARCHAR(100),
    available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
);
```

### Cart Table
```sql
CREATE TABLE cart (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Cart Items Table
```sql
CREATE TABLE cart_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    cart_id BIGINT NOT NULL,
    food_item_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    FOREIGN KEY (cart_id) REFERENCES cart(id),
    FOREIGN KEY (food_item_id) REFERENCES food_items(id)
);
```

## 📊 Sample Data

The application includes sample data with:

### Restaurants (5 total)
1. **Spice Garden** - Indian cuisine (Rating: 4.5)
2. **Pizza Paradise** - Italian cuisine (Rating: 4.2)
3. **Dragon Wok** - Chinese cuisine (Rating: 4.0)
4. **Burger Barn** - American cuisine (Rating: 4.3)
5. **Sushi Master** - Japanese cuisine (Rating: 4.6)

### Food Items (25 total)
- 5 items per restaurant
- Prices in Indian Rupees (₹50 - ₹450)
- Categories: Main Course, Appetizer, Dessert, Sides, Drinks
- Images from Unsplash

### Sample Prices (INR)
- Butter Chicken: ₹450
- Pizza: ₹350-450
- Burger: ₹320-380
- Sushi: ₹280-450
- Biryani: ₹400

## 🎨 UI Features

- **Restaurant Background** - Beautiful restaurant-themed background image
- **Orange Theme** - Professional orange (#ff6b35) primary color
- **Poppins Font** - Modern, clean typography
- **Semi-transparent Cards** - Glass effect with 95% opacity
- **Responsive Design** - Mobile-friendly layout
- **Smooth Animations** - Hover effects and transitions
- **Dark Overlay** - Ensures text readability on background

## 🔧 Configuration

### Backend Configuration (`application.properties`)
- **Database**: H2 file-based (no installation needed)
- **Server Port**: 8080
- **JWT Secret**: Configurable token secret
- **JWT Expiration**: 24 hours
- **CORS**: Configured for frontend access

### Frontend Configuration
- **API Base URL**: Auto-detects Codespaces vs localhost
- **Font**: Poppins from Google Fonts
- **Theme**: Orange with restaurant background

## 🐛 Troubleshooting

### Backend Issues

**Maven Wrapper permission error:**
```bash
chmod +x backend/mvnw
```

**Port 8080 already in use:**
- Change port in `application.properties`:
  ```properties
  server.port=8081
  ```

### Frontend Issues

**CORS errors:**
- Ensure backend is running on port 8080
- Check CORS configuration in `SecurityConfig.java`

**Dependency installation errors:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Codespaces Issues

**Build fails on postCreateCommand:**
- Run manually: `cd backend && ./mvnw install -DskipTests`
- Run: `cd frontend && npm install`

## 🔒 Security Notes

- JWT tokens stored in localStorage for demo purposes
- In production, use httpOnly cookies for token storage
- Update JWT secret key in production
- Enable HTTPS in production
- Add rate limiting for API endpoints
- BCrypt encryption for passwords

## 📝 License

This project is for educational purposes.

## 👨‍💻 Author

Created for demonstrating full-stack web development with Java Spring Boot and React.

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify for your own use.

## 📧 Contact

For questions or issues, please refer to the project documentation.
