# 🚗 CARVIX — Car Reseller Platform (MERN Stack)

A full-stack, futuristic car marketplace for buying and selling pre-owned vehicles.

---

## 🏗️ Tech Stack

| Layer     | Technology                         |
|-----------|------------------------------------|
| Frontend  | React 18 + Vite + React Router v6  |
| Backend   | Node.js + Express.js               |
| Database  | MongoDB + Mongoose                 |
| Auth      | JWT (jsonwebtoken) + bcryptjs      |
| Files     | Multer (local disk storage)        |
| Styling   | Pure CSS with CSS Variables        |

---

## ✨ Features

### Buyer
- Browse all active car listings with filters (brand, fuel, transmission, body, city, price)
- Sort by newest, price, year
- View full car details with up to 6 photos
- Reveal seller's phone and email directly on listing
- See accident history, mileage, specs, and more

### Seller
- Register as a seller with a dedicated account type
- 4-step car listing form:
  - Step 1: Car details (brand, model, variant, year, price, mileage, fuel, transmission, color, body, condition, owners, accident history, description)
  - Step 2: Upload up to 6 photos (cover + gallery)
  - Step 3: Contact information
  - Step 4: Review and publish
- Dashboard with stats (total listings, active, paused, total views)
- Pause/activate listings without deleting
- Remove/delete a listing (permanently removes files too)

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** v18+ (https://nodejs.org)
- **MongoDB** running locally OR use MongoDB Atlas (free cloud)

---

### 1. Clone / Extract the project

```bash
# Navigate to project root
cd car-reseller
```

---

### 2. Setup Backend

```bash
cd backend
npm install
```

Edit `.env` to set your MongoDB connection:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/carvix
JWT_SECRET=carvix_super_secret_key_2024
FRONTEND_URL=http://localhost:5173
```

> If using MongoDB Atlas, replace MONGO_URI with your Atlas connection string.

Start backend:
```bash
npm run dev       # with nodemon (auto-restart)
# OR
npm start         # production
```

Backend will run on → **http://localhost:5000**

---

### 3. Setup Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Frontend will run on → **http://localhost:5173**

---

### 4. Test the App

Open **http://localhost:5173** in your browser.

**Demo accounts to create:**
1. Register as a **Seller** → list a car
2. Register as a **Buyer** → browse and view listings

---

## 📁 Project Structure

```
car-reseller/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema (buyer/seller)
│   │   └── Car.js           # Car listing schema
│   ├── routes/
│   │   ├── auth.js          # Register, Login endpoints
│   │   └── cars.js          # CRUD for car listings
│   ├── middleware/
│   │   └── auth.js          # JWT protect + sellerOnly
│   ├── uploads/             # Uploaded car images (auto-created)
│   ├── server.js            # Express app entry
│   └── .env                 # Environment config
│
└── frontend/
    └── src/
        ├── context/
        │   └── AuthContext.jsx    # Auth state, login/register/logout
        ├── components/
        │   ├── Navbar.jsx         # Navigation with role-aware links
        │   └── CarCard.jsx        # Car listing card component
        ├── pages/
        │   ├── Home.jsx           # Landing page
        │   ├── Login.jsx          # Login page
        │   ├── Register.jsx       # Register (buyer or seller)
        │   ├── BrowseCars.jsx     # Car marketplace with filters
        │   ├── CarDetail.jsx      # Individual car detail view
        │   ├── ListCar.jsx        # Seller's 4-step listing form
        │   └── SellerDashboard.jsx # Seller's listings management
        ├── App.jsx               # Routes + AuthProvider
        └── index.css             # Global CSS variables & base styles
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint             | Access  | Description              |
|--------|----------------------|---------|--------------------------|
| POST   | /api/auth/register   | Public  | Register buyer or seller |
| POST   | /api/auth/login      | Public  | Login and get JWT token  |

### Cars
| Method | Endpoint                | Access        | Description                  |
|--------|-------------------------|---------------|------------------------------|
| GET    | /api/cars               | Public        | Get all active listings      |
| GET    | /api/cars/:id           | Public        | Get car detail (increments views) |
| GET    | /api/cars/seller/my     | Seller only   | Get seller's own listings    |
| POST   | /api/cars               | Seller only   | Create a new listing         |
| DELETE | /api/cars/:id           | Seller only   | Remove a listing             |
| PATCH  | /api/cars/:id/toggle    | Seller only   | Toggle active/paused         |

---

## 🎨 Design System

| Token       | Value                        |
|-------------|------------------------------|
| `--bg`      | `#07070D` (deep black)       |
| `--accent`  | `#00C2FF` (electric blue)    |
| `--danger`  | `#FF3355` (red)              |
| `--success` | `#00FF88` (green)            |
| Font Head   | Orbitron (futuristic)        |
| Font Body   | Rajdhani (clean, modern)     |
| Font Mono   | Share Tech Mono (techy)      |

---

## 🔒 Security Notes

- Passwords hashed with bcryptjs (12 rounds)
- JWT tokens expire in 7 days
- Protected routes require valid Bearer token
- Sellers can only delete/edit their OWN listings
- File uploads restricted to images (8MB max, 6 per listing)

---

## 📦 Production Deployment

1. Use MongoDB Atlas for hosted database
2. Deploy backend to Railway, Render, or Heroku
3. Deploy frontend to Vercel or Netlify (set `VITE_API_URL`)
4. For production image hosting, replace Multer with AWS S3 or Cloudinary

---

## 🚧 Future Improvements

- [ ] WhatsApp integration for instant seller contact
- [ ] Car comparison feature
- [ ] Saved/favorited cars for buyers
- [ ] Admin panel for platform moderation
- [ ] Email notifications on new enquiries
- [ ] Cloudinary/S3 for scalable image storage
- [ ] Car loan EMI calculator
