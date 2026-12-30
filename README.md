# Vamsi FoodExpress

A full-stack food delivery web application built with Java Spring Boot and React.

## Quick Start in GitHub Codespaces

### 1. Open in Codespaces
Click the green "Code" button on this repository and select "Open with Codespaces" → "New codespace"

### 2. Wait for Setup
The Codespace will automatically:
- Install Java 17 and Maven
- Install Node.js and npm
- Build the backend project
- Install frontend dependencies

This takes about 2-3 minutes on first run.

### 3. Start the Application
Once setup is complete, run:
```bash
./start.sh
```

This script starts both backend (port 8080) and frontend (port 3000) servers.

### 4. Access the App
The frontend will automatically open in your browser. If not, look for the "Frontend" port notification in the bottom-right corner of VS Code and click "Open in Browser".

## Tech Stack

### Backend
- Java 17
- Spring Boot 3
- Spring Security (JWT Authentication)
- Spring Data JPA
- H2 Database (file-based, no setup needed)
- Maven (via Maven Wrapper)

### Frontend
- React 18
- React Router
- Axios
- CSS3

## Features

### Customer Module
- User registration with email, password, name, phone, and address
- Login/logout with JWT token authentication
- User profile management (view and update profile)
- Search restaurants by name or cuisine type
- Search food items by name

### Restaurant Module
- Restaurant listing with images, ratings, and cuisine types
- Restaurant details with full information
- Food menu management per restaurant
- Food item images and descriptions
- CRUD operations for restaurants and food items (admin)

### Food Cart Module
- Add food items to cart
- Remove items from cart
- Increase/decrease item quantities
- View cart with total price calculation

## Manual Start (Optional)

If you prefer to start servers manually:

### Backend
```bash
cd backend
./mvnw spring-boot:run
```

### Frontend (in a new terminal)
```bash
cd frontend
npm start
```

## Sample Data

The application includes sample data with:
- 5 restaurants (Indian, Italian, Chinese, American, Japanese cuisine)
- 25 food items across all restaurants
- Sample images from Unsplash

Sample data is automatically loaded on first run from `backend/src/main/resources/data.sql`.

## Project Structure

```
VamsiFoodExpress/
├── .devcontainer/          # GitHub Codespaces configuration
├── backend/
│   ├── .mvn/               # Maven Wrapper files
│   ├── mvnw                # Maven Wrapper script
│   ├── src/main/java/com/vamsifoodexpress/
│   │   ├── config/         # Security and database configuration
│   │   ├── controller/     # REST API controllers
│   │   ├── model/          # JPA entity classes
│   │   ├── repository/     # JPA repositories
│   │   ├── service/        # Business logic layer
│   │   ├── dto/            # Data transfer objects
│   │   ├── security/       # JWT and security components
│   │   └── VamsiFoodExpressApplication.java
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── data.sql        # Sample data
│   └── pom.xml
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React context (Auth)
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service
│   │   ├── config.js       # Environment configuration
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── start.sh                # Start script for Linux/Mac
└── start.bat               # Start script for Windows
```

## Database

This project uses H2 file-based database, which requires no setup:
- Database file is created automatically in `backend/data/`
- No database server installation needed
- Data persists between runs
- H2 Console available at `/h2-console` for debugging (optional)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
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

## Troubleshooting

### Codespaces Issues

**Build fails on postCreateCommand:**
- Wait for the setup to complete manually
- Run `cd backend && ./mvnw install -DskipTests`
- Run `cd frontend && npm install`

**Frontend can't connect to backend:**
- Ensure both servers are running
- Check that ports 8080 and 3000 are forwarded
- Look at the "Ports" tab in VS Code

**Maven Wrapper permission error:**
- Run `chmod +x backend/mvnw`

### Local Development

If running locally (not in Codespaces):
- Install Java 17, Maven, and Node.js
- Update `frontend/src/config.js` to use `http://localhost:8080`
- Run `./start.sh` (Linux/Mac) or `start.bat` (Windows)

## Security Notes

- JWT tokens are stored in localStorage for demo purposes
- In production, use httpOnly cookies for token storage
- Update JWT secret key in production
- Enable HTTPS in production
- Add rate limiting for API endpoints

## License

This project is for educational purposes.
