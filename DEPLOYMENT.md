# 🚀 Deployment Guide - Vamsi FoodExpress

This guide explains how to deploy Vamsi FoodExpress for free on various platforms.

## 📊 Project Analysis

### Tech Stack
- **Backend**: Java 17, Spring Boot 3, H2 Database (file-based)
- **Frontend**: React 18, React Router, Axios
- **Database**: H2 (file-based, no external DB needed)
- **Build Tools**: Maven Wrapper, npm

### Deployment Considerations
- ✅ **No external database needed** - H2 is file-based
- ✅ **Maven Wrapper included** - No Maven installation required
- ✅ **Static frontend** - Can be deployed to any static host
- ⚠️ **Java required** - Need platform that supports Java 17
- ⚠️ **Two separate deployments** - Backend and frontend need different hosts

## 🌟 Free Deployment Options

### Option 1: Render (Recommended)

**Best for:** Full-stack with separate backend/frontend

**Pros:**
- Free tier available
- Good Java support
- Automatic builds from GitHub
- PostgreSQL free tier (not needed for this project)
- SSL certificates included

**Pricing:**
- Free: 750 hours/month, 512MB RAM
- Web Services: Free
- Static Sites: Free

---

#### Backend Deployment (Render) - Step by Step

**Step 1: Prepare Your Code**
```bash
# Navigate to project directory
cd D:\VamaiFoodExpress

# Initialize Git repository (if not already done)
git init
git add .
git commit -m "Initial commit: Vamsi FoodExpress"
git branch -M main
```

**Step 2: Push to GitHub**
```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/vamsi-food-express.git

# Push to GitHub
git push -u origin main
```

**Step 3: Sign Up for Render**
1. Go to https://render.com
2. Click "Sign Up" in the top right
3. Choose "Sign up with GitHub"
4. Authorize Render to access your GitHub repositories
5. Select your GitHub account and authorize

**Step 4: Create Backend Web Service**
1. After signing in, click "New" button (top right)
2. Select "Web Service"
3. You'll see your GitHub repositories
4. Find and select `vamsi-food-express` repository
5. Click "Connect" button

**Step 5: Configure Backend Service**
On the "Create New Web Service" page:

1. **Name**: Enter `vamsi-food-express-backend`
2. **Branch**: Keep as `main`
3. **Root Directory**: Type `backend`
4. **Runtime**: Select "Java 17"
5. **Build Command**: 
   ```
   ./mvnw clean install && ./mvnw spring-boot:run:build
   ```
6. **Start Command**:
   ```
   java -jar target/vamsi-food-express-1.0.0.jar
   ```
7. **Instance Type**: Select "Free" (512MB RAM, 0.1 vCPU)
8. Click "Create Web Service"

**Step 6: Wait for Deployment**
- Render will start building your application
- This takes 2-5 minutes
- Watch the build logs in the "Logs" tab
- Once deployed, you'll see a public URL like: `https://vamsi-food-express-backend.onrender.com`

**Step 7: Configure Environment Variables (if needed)**
1. Click on your service
2. Go to "Environment" tab
3. Add variable: `PORT` with value `8080`
4. Click "Save Changes"
5. Service will redeploy automatically

**Step 8: Test Backend**
- Open your backend URL in browser
- Try accessing: `https://your-backend-url.onrender.com/api/restaurants`
- You should see JSON response with restaurant data

---

#### Frontend Deployment (Render Static Site) - Step by Step

**Step 1: Build Frontend Locally**
```bash
cd frontend
npm run build
```

**Step 2: Update API URL in Frontend**
Open `frontend/src/config.js` and update:
```javascript
const getBackendUrl = () => {
  // Replace with your Render backend URL
  return 'https://vamsi-food-express-backend.onrender.com';
};
```

**Step 3: Create Frontend Static Site on Render**
1. Go to Render dashboard
2. Click "New" → "Static Site"
3. Select your `vamsi-food-express` repository
4. Click "Connect"

**Step 4: Configure Static Site**
On the "Create New Static Site" page:

1. **Name**: Enter `vamsi-food-express-frontend`
2. **Branch**: Keep as `main`
3. **Root Directory**: Type `frontend`
4. **Build Command**: `npm run build`
5. **Publish Directory**: Type `frontend/build`
6. Click "Create Static Site"

**Step 5: Wait for Deployment**
- Render will build your React app
- Takes 1-3 minutes
- Once deployed, you'll get URL like: `https://vamsi-food-express-frontend.onrender.com`

**Step 6: Test Frontend**
- Open your frontend URL in browser
- Test all features: login, restaurants, cart, profile
- Verify API calls work with backend

---

#### Frontend Deployment (Render Static Site) - Step by Step

1. **Create Static Site**
   - Click "New" → "Static Site"
   - Connect your GitHub repository
   - Root directory: `frontend`
   - Build Command: `npm run build`
   - Publish directory: `frontend/build`
   - Click "Create Static Site"

2. **Update API URL**
   - Update `frontend/src/config.js` to use your Render backend URL
   - Or use environment variables

---

### Option 2: Railway - Step by Step

**Best for:** Full-stack in one place

**Pros:**
- Full-stack support
- Good Java support
- Automatic deployments from GitHub
- Free PostgreSQL (not needed)
- SSL included

**Pricing:**
- Free: $5 credit/month (enough for small apps)
- Includes: 512MB RAM, 0.5 vCPU

---

#### Step 1: Sign Up for Railway
1. Go to https://railway.app
2. Click "Start a New Project"
3. Click "Deploy from GitHub repo"
4. Authorize Railway to access your GitHub
5. Select your GitHub account

#### Step 2: Select Repository
1. Find `vamsi-food-express` in your repositories
2. Click "Import" button

#### Step 3: Configure Services
Railway will auto-detect your project. You'll see:

**For Backend (Java Spring Boot):**
- **Service Name**: `vamsi-food-express-backend`
- **Repository**: Your GitHub repo
- **Branch**: `main`
- **Root Directory**: `backend`
- **Build Command**: (auto-detected) `./mvnw clean install`
- **Start Command**: (auto-detected) `java -jar target/vamsi-food-express-1.0.0.jar`
- Click "Deploy"

**For Frontend (React):**
- Click "Add Service" → "Database" → "PostgreSQL" (optional, not needed)
- Click "Add Service" → "Deploy from GitHub repo"
- Select same repository
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Start Command**: `npm start`
- Click "Deploy"

#### Step 4: Wait for Deployment
- Railway will build and deploy both services
- Watch the logs in each service
- Takes 3-5 minutes total

#### Step 5: Get Your URLs
- Backend: Click backend service → "Settings" → "Domains"
- Frontend: Click frontend service → "Settings" → "Domains"
- Copy the public URLs

#### Step 6: Update Frontend API URL
- Open `frontend/src/config.js`
- Update to use your Railway backend URL
- Push changes to GitHub
- Railway will auto-redeploy

#### Step 7: Test
- Open frontend URL in browser
- Test all features

---

### Option 3: Cyclic.sh - Step by Step

**Best for:** Full-stack with no configuration

**Pros:**
- Completely free
- Supports Java/Node.js
- Auto-detects from GitHub
- SSL included
- Database support

**Pricing:**
- Free: Always free
- Resources: 512MB RAM, 1 vCPU

---

#### Step 1: Sign Up for Cyclic
1. Go to https://cyclic.sh
2. Click "Sign up with GitHub"
3. Authorize Cyclic to access your repositories

#### Step 2: Create New App
1. Click "Create New App" (or "New Project")
2. Choose "Import from GitHub"
3. Select your `vamsi-food-express` repository
4. Click "Import"

#### Step 3: Configure Project
Cyclic will scan your project. You may need to configure:

**For Backend:**
- **Project Name**: `vamsi-food-express`
- **Language**: Java
- **Build Command**: `cd backend && ./mvnw clean install`
- **Start Command**: `cd backend && ./mvnw spring-boot:run`
- **Port**: 8080

**For Frontend:**
- Add a new service or configure as multi-service
- **Language**: Node.js
- **Build Command**: `cd frontend && npm install && npm run build`
- **Start Command**: `cd frontend && npm start`
- **Port**: 3000

#### Step 4: Deploy
- Click "Deploy" button
- Cyclic will build and deploy
- Takes 2-4 minutes

#### Step 5: Get Your URL
- After deployment, you'll get a public URL
- Format: `https://your-app.cyclic.app`

#### Step 6: Test
- Open the URL in browser
- Test all features

---

### Option 4: Vercel (Frontend) + Render (Backend) - Step by Step

**Best for:** Optimized frontend hosting

**Pros:**
- Vercel: Excellent React performance, global CDN
- Render: Reliable backend hosting
- Both have free tiers
- Great developer experience

---

#### Backend on Render (Follow Option 1 Backend Steps above)

#### Frontend on Vercel - Step by Step

**Step 1: Sign Up for Vercel**
1. Go to https://vercel.com
2. Click "Sign Up"
3. Sign up with GitHub, GitLab, or Bitbucket
4. Authorize Vercel to access your repositories

**Step 2: Import Project**
1. Click "Add New Project"
2. Select "Continue with GitHub"
3. Find and select `vamsi-food-express` repository
4. Click "Import"

**Step 3: Configure Project**
On the "Configure Project" page:

1. **Project Name**: `vamsi-food-express-frontend`
2. **Framework Preset**: Select "Create React App"
3. **Root Directory**: Type `frontend`
4. **Build Command**: `npm run build`
5. **Output Directory**: `build`
6. Click "Deploy"

**Step 4: Update API URL**
- Open `frontend/src/config.js`
- Update to use your Render backend URL:
  ```javascript
  const getBackendUrl = () => {
    return 'https://vamsi-food-express-backend.onrender.com';
  };
  ```
- Commit and push changes to GitHub
- Vercel will auto-redeploy

**Step 5: Wait for Deployment**
- Vercel will build and deploy
- Takes 1-2 minutes
- You'll get URL like: `https://vamsi-food-express-frontend.vercel.app`

**Step 6: Test**
- Open frontend URL
- Test all features

---

### Option 5: Netlify (Frontend) + Render (Backend) - Step by Step

**Best for:** Easy frontend deployment

**Pros:**
- Netlify: Easy drag-and-drop or Git deployment
- Free SSL
- Form handling
- Edge network

---

#### Backend on Render (Follow Option 1 Backend Steps above)

#### Frontend on Netlify - Step by Step

**Step 1: Build Frontend Locally**
```bash
cd frontend
npm install
npm run build
```

**Step 2: Sign Up for Netlify**
1. Go to https://netlify.com
2. Click "Sign up"
3. Sign up with GitHub, GitLab, Bitbucket, or email

**Step 3: Deploy via Drag and Drop**
1. Sign in to Netlify
2. You'll see "Sites" tab
3. Drag and drop the `frontend/build` folder into the upload area
4. Wait for upload and deployment
5. Get your URL like: `https://your-app.netlify.app`

**Step 4: Update API URL**
- Open `frontend/src/config.js`
- Update to use your Render backend URL
- Rebuild: `npm run build`
- Redeploy to Netlify

**Step 5: Deploy via Git (Alternative)**
1. In Netlify, click "Add new site" → "Import an existing project"
2. Connect your GitHub repository
3. Select `vamsi-food-express`
4. Configure:
   - Build command: `npm run build`
   - Publish directory: `frontend/build`
   - Branch: `main`
5. Click "Deploy site"

**Step 6: Test**
- Open your Netlify URL
- Test all features

---

### Option 6: Glitch - Step by Step

**Best for:** Quick demos and testing

**Pros:**
- Completely free
- Live coding
- Auto-deploys from GitHub
- Good for prototyping

**Pricing:**
- Free: Always free
- Resources: 512MB RAM, 1 vCPU
- Sleeps after inactivity

---

#### Step 1: Sign Up for Glitch
1. Go to https://glitch.com
2. Click "Sign in"
3. Sign in with GitHub
4. Authorize Glitch to access your repositories

#### Step 2: Create New Project
1. Click "New Project"
2. Select "Import from GitHub"
3. Search for `vamsi-food-express`
4. Click "Import"

#### Step 3: Configure Project
Glitch will auto-detect your setup. You may need to adjust:

**For Backend:**
- Open `glitch.json` (if it exists) or settings
- Start command: `cd backend && ./mvnw spring-boot:run`
- This will start the backend on port 8080

**Note:** Glitch is best for single-service demos. For full-stack, consider other options.

#### Step 4: Deploy
- Glitch auto-deploys from GitHub
- Changes are live
- Get your URL: `https://your-app-name.glitch.me`

#### Step 5: Test
- Open the Glitch URL
- Test backend functionality

---

### Option 7: Back4App - Step by Step

**Best for:** Java-focused hosting

**Pros:**
- Specialized for Java
- Free tier available
- PostgreSQL included
- Good for Spring Boot

**Pricing:**
- Free: 550MB heap, 750 hours/month
- Postgres: 10MB storage

---

#### Step 1: Sign Up for Back4App
1. Go to https://back4app.com
2. Click "Sign Up"
3. Fill in your details and create account

#### Step 2: Create App
1. Click "Create App"
2. Choose "Create from Source Code"
3. Select "GitHub"
4. Authorize Back4App to access your repositories

#### Step 3: Select Repository
1. Find `vamsi-food-express` repository
2. Click "Select"

#### Step 4: Configure App
On the configuration page:

1. **App Name**: `vamsi-food-express`
2. **Runtime**: Select "Java 17"
3. **Build Command**: `./mvnw clean install`
4. **Run Command**: `java -jar target/vamsi-food-express-1.0.0.jar`
5. **Root Directory**: `backend`
6. Click "Create App"

#### Step 5: Wait for Deployment
- Back4App will build and deploy
- Takes 3-5 minutes
- You'll get URL like: `https://vamsi-food-express.b4a.run`

#### Step 6: Deploy Frontend Separately
- Use Vercel or Netlify for React frontend (see Option 4 or 5)

#### Step 7: Test
- Open backend URL
- Test API endpoints
- Test frontend connectivity

---

## 🎯 Recommended Deployment Strategy

### For Production Use:

**Option A: Render (Backend) + Vercel (Frontend)**
- **Why:** Best performance, separate scaling, global CDN
- **Cost:** Free
- **Setup:** Medium difficulty

**Option B: Railway**
- **Why:** Full-stack in one place, easy management
- **Cost:** Free (with $5 credit)
- **Setup:** Easy

**Option C: Cyclic.sh**
- **Why:** Completely free, auto-detects everything
- **Cost:** Free
- **Setup:** Easiest

### For Demo/Testing:

**Option D: Glitch**
- **Why:** Quick setup, live editing
- **Cost:** Free
- **Setup:** Very easy

## 📝 Pre-Deployment Checklist

### Backend Preparation - Step by Step

**Step 1: Update Production Configuration**
1. Open `backend/src/main/resources/application.properties`
2. Ensure these settings are correct:
   ```properties
   spring.application.name=VamsiFoodExpress
   spring.datasource.url=jdbc:h2:file:./data/vamsi_food_express;DB_CLOSE_ON_EXIT=FALSE;AUTO_SERVER=TRUE
   spring.datasource.driver-class-name=org.h2.Driver
   spring.jpa.hibernate.ddl-auto=update
   spring.jpa.show-sql=false
   server.port=8080
   spring.h2.console.enabled=false
   ```

**Step 2: Update JWT Secret (Security)**
1. In `application.properties`, change:
   ```properties
   jwt.secret=YOUR_SECURE_RANDOM_SECRET_KEY_HERE_MIN_32_CHARACTERS
   ```
2. Use a strong random string for production

**Step 3: Configure CORS for Production Domain**
1. Open `backend/src/main/java/com/vamsifoodexpress/config/SecurityConfig.java`
2. Update the `corsConfigurationSource()` method:
   ```java
   @Bean
   public CorsConfigurationSource corsConfigurationSource() {
       CorsConfiguration configuration = new CorsConfiguration();
       configuration.setAllowedOriginPatterns(Arrays.asList("https://your-frontend-domain.com"));
       configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
       configuration.setAllowedHeaders(Arrays.asList("*"));
       configuration.setAllowCredentials(true);
       
       UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
       source.registerCorsConfiguration("/**", configuration);
       return source;
   }
   ```

**Step 4: Remove H2 Console**
- Already done in Step 1 (set `spring.h2.console.enabled=false`)

**Step 5: Test Production Build**
```bash
cd backend
./mvnw clean install
./mvnw spring-boot:run:build
```

### Frontend Preparation - Step by Step

**Step 1: Build Frontend Locally**
```bash
cd frontend
npm install
npm run build
```

**Step 2: Test Production Build**
```bash
# Serve the build locally to test
npx serve -s build
# Open http://localhost:5000 in browser
```

**Step 3: Update API URL for Production**
1. Open `frontend/src/config.js`
2. Change to your production backend URL:
   ```javascript
   const getBackendUrl = () => {
     // Replace with your production backend URL
     return 'https://your-backend-url.com';
   };
   ```

**Step 4: Remove Mock Data (if using real backend)**
- In `frontend/src/contexts/AuthContext.js`, remove mock login/register
- In `frontend/src/pages/RestaurantList.js`, remove mock data import
- In `frontend/src/pages/RestaurantDetail.js`, remove mock data import
- In `frontend/src/pages/Cart.js`, remove localStorage mock cart
- Restore original API calls

**Step 5: Commit Changes**
```bash
git add .
git commit -m "Ready for production deployment"
git push
```

### Database Step by Step

**Current Setup: H2 File Database (No External DB Needed)**

**Step 1: Verify H2 Configuration**
- H2 database is already configured in `application.properties`
- Data will be stored in `backend/data/` folder
- No external database service needed

**Step 2: For Production (Optional - PostgreSQL Migration)**

If you want to use PostgreSQL instead of H2 for production:

**Step 2a: Update Dependencies in `pom.xml`**
```xml
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
</dependency>
```

**Step 2b: Update `application.properties`**
```properties
# Remove H2
# spring.datasource.url=jdbc:h2:file:./data/vamsi_food_express...

# Add PostgreSQL
spring.datasource.url=jdbc:postgresql://your-host:5432/your-database
spring.datasource.username=your-username
spring.datasource.password=your-password
spring.datasource.driver-class-name=org.postgresql.Driver
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
```

**Step 2c: Run Migrations**
- PostgreSQL will auto-create tables via JPA
- Or use Flyway for manual migrations

**Note:** H2 is fine for most small projects. PostgreSQL is recommended for high-traffic production apps.

## 🔧 Deployment-Specific Configurations

### For Render
Add to `backend/src/main/resources/application-prod.properties`:
```properties
server.port=${PORT}
spring.datasource.url=jdbc:h2:file:./data/vamsi_food_express;DB_CLOSE_ON_EXIT=FALSE
spring.h2.console.enabled=false
```

### For Railway
Railway auto-detects, but ensure your `pom.xml` has the Spring Boot plugin.

### For Vercel
Create `frontend/vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "devCommand": "npm start"
}
```

### For Netlify
Create `frontend/netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "build"
```

## 🌐 Domain Configuration

### Custom Domain
- All platforms support custom domains
- Free SSL certificates included
- Configure DNS settings:
  - A record: points to platform IP
  - CNAME: points to platform hostname

### Subdomain
- All platforms provide free subdomains:
  - Render: `your-app.onrender.com`
  - Railway: `your-app.railway.app`
  - Vercel: `your-app.vercel.app`
  - Netlify: `your-app.netlify.app`

## 🔒 Security Considerations for Production

1. **Environment Variables**
   - Store sensitive data in environment variables
   - Never commit secrets to Git
   - Use `.env` files (in `.gitignore`)

2. **JWT Secret**
   - Use a strong, random secret key
   - Store in environment variable
   - Regularly rotate keys

3. **HTTPS**
   - All platforms provide free SSL
   - Enforce HTTPS in production
   - Update CORS to allow HTTPS only

4. **Rate Limiting**
   - Implement rate limiting on API endpoints
   - Prevent abuse
   - Protect against DDoS

5. **Database**
   - For production, consider PostgreSQL over H2
   - Enable regular backups
   - Use connection pooling

## 📊 Performance Optimization

### Backend
- Enable GZIP compression
- Optimize database queries
- Use caching where appropriate
- Implement pagination for large datasets

### Frontend
- Code splitting with React.lazy()
- Image optimization
- Minimize bundle size
- Use CDN for static assets

## 🧪 Testing After Deployment

1. **Backend Health Check**
   - Test API endpoints
   - Check database connectivity
   - Verify authentication

2. **Frontend Testing**
   - Test all pages load correctly
   - Verify API connectivity
   - Test responsive design
   - Check console for errors

3. **Integration Testing**
   - Test user registration/login
   - Test cart functionality
   - Test search features
   - Verify data persistence

## 🔄 CI/CD Setup

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Deploy to Render
      run: |
        curl https://api.render.com/v1/services/YOUR_SERVICE_ID/deploys
```

## 📈 Monitoring

### Render
- Built-in metrics dashboard
- Error logs
- Response time tracking

### Railway
- Real-time logs
- Metrics dashboard
- Resource usage

### Vercel
- Analytics dashboard
- Real-time logs
- Performance monitoring

## 🆘 Troubleshooting Deployment Issues

### Build Failures
- Check Java version compatibility
- Verify Maven dependencies
- Review build logs

### Runtime Errors
- Check application logs
- Verify environment variables
- Test database connectivity

### CORS Issues
- Update CORS configuration
- Allow your frontend domain
- Check preflight requests

## 💡 Recommendation

**For this project, I recommend:**

**Option 1: Render (Backend) + Vercel (Frontend)**
- **Why:** Best performance, reliable, professional
- **Cost:** Free
- **Difficulty:** Medium

**Alternative: Cyclic.sh**
- **Why:** Easiest setup, completely free
- **Cost:** Free
- **Difficulty:** Easy

Choose based on your needs:
- **Quick demo**: Glitch
- **Easy setup**: Cyclic.sh
- **Production-ready**: Render + Vercel
- **Full-stack management**: Railway

## 📞 Support

For platform-specific issues:
- **Render**: https://render.com/docs
- **Railway**: https://docs.railway.app
- **Vercel**: https://vercel.com/docs
- **Netlify**: https://docs.netlify.com
- **Cyclic**: https://docs.cyclic.sh
