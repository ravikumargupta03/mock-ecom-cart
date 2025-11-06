# Vibe Cart - E-Commerce Application

A full-stack e-commerce application built with React and Node.js, featuring a product catalog, shopping cart, and checkout system.

## 🚀 Tech Stack

### Frontend
- **React** 18.2.0 - UI library
- **React Router DOM** 6.16.0 - Client-side routing
- **Axios** 1.5.0 - HTTP client for API calls

### Backend
- **Node.js** - Runtime environment
- **Express** 4.18.2 - Web framework
- **MongoDB** with **Mongoose** 7.5.0 - Database and ODM
- **CORS** 2.8.5 - Cross-origin resource sharing

## 📁 Project Structure

```
vibe-cart/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   └── Cart.js
│   ├── routes/
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── checkout.js
│   ├── server.js
│   ├── package.json
│   └── .gitignore
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Navbar.css
│   │   │   ├── CheckoutModal.js
│   │   │   └── CheckoutModal.css
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Home.css
│   │   │   ├── Cart.js
│   │   │   └── Cart.css
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .gitignore
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (optional - app works with mock data fallback)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibe-cart
```

4. Start MongoDB (if using local MongoDB):
```bash
# On Windows (if MongoDB is installed as a service, it should start automatically)
# On macOS/Linux:
mongod
```

5. Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

**Note:** If MongoDB is not running, the app will automatically fall back to mock data stored in memory.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## 📡 API Endpoints

### Products
- **GET** `/api/products` - Get all products
  - Returns: Array of products with `id`, `name`, `price`, `image`

### Cart
- **GET** `/api/cart` - Get cart items and total
  - Returns: `{ items: [...], total: number }`
- **POST** `/api/cart` - Add item to cart
  - Body: `{ productId: string, qty: number }`
  - Returns: Updated cart object
- **DELETE** `/api/cart/:id` - Remove item from cart
  - Returns: Updated cart object

### Checkout
- **POST** `/api/checkout` - Process checkout
  - Body: `{ cartItems: [...], name: string, email: string }`
  - Returns: Receipt object with `total`, `timestamp`, `orderId`, `customer`, `items`

## ✨ Features

### Frontend Features
- ✅ Product grid with responsive layout
- ✅ Add to cart functionality
- ✅ Shopping cart page with item management
- ✅ Remove items from cart
- ✅ Checkout form with validation
- ✅ Receipt modal after successful checkout
- ✅ Error handling and loading states
- ✅ Responsive design (mobile-friendly)
- ✅ Clean, professional UI

### Backend Features
- ✅ RESTful API endpoints
- ✅ MongoDB integration with Mongoose
- ✅ Mock data fallback when MongoDB is unavailable
- ✅ Automatic product seeding
- ✅ Cart persistence in MongoDB
- ✅ Error handling

## 🎨 UI Features

- **Home Page**: Displays products in a responsive grid with "Add to Cart" buttons
- **Cart Page**: Shows cart items with quantity, price, and total. Includes remove functionality
- **Checkout Modal**: Form for customer information (name, email) with validation
- **Receipt Modal**: Displays order confirmation with order details

## 🔧 Development

### Backend Development
- Uses `nodemon` for auto-restart during development
- MongoDB connection with automatic fallback to mock data
- CORS enabled for frontend communication

### Frontend Development
- React development server with hot reload
- Axios for API communication
- React Router for navigation

## 📝 Notes

- The application works with or without MongoDB. If MongoDB is not available, it uses in-memory mock data.
- Products are automatically seeded when the backend starts and the database is empty.
- Cart data persists in MongoDB when available, otherwise uses in-memory storage.
- All images use Unsplash URLs for demo purposes.

## 🚀 Deployment

### Backend Deployment
1. Set environment variables (PORT, MONGODB_URI)
2. Install dependencies: `npm install`
3. Start server: `npm start`

### Frontend Deployment
1. Build the app: `npm run build`
2. Serve the `build` folder using a static file server or hosting service

## 📄 License

ISC

## 👤 Author

Created as a full-stack e-commerce demo project.

---

**Happy Shopping! 🛒**

