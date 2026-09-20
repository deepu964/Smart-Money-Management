# Step-by-Step Guide: Authentication Integration (Node.js + MongoDB + JWT)

> **Target:** Smart Money Manager (MMA)  
> **Purpose:** Complete start-to-finish instructions to implement user registration, encrypted password storage, JWT authentication, and connecting it to your React frontend.  
> **Note:** All code snippets below are for you to follow and build yourself.

---

## 📋 How JWT Authentication Works (MERN Flow)

```text
1. Sign Up / Login:
   React Frontend ───────── POST { email, password } ────────> Node.js / Express
                                                                      │
2. Verification & Hash:                                               ▼
   Verify credentials / Hash with bcrypt ─────────────────────> MongoDB Atlas
                                                                      │
3. Issue Token:                                                       ▼
   Node.js signs a secure JSON Web Token (JWT) <─────────────── User Record
                                                                      │
4. Return Token:                                                      ▼
   React receives { token, user } <─────────────────────────── Send JSON Response
        │
        ├── Saves `token` in `localStorage.setItem('smm_token', token)`
        └── Updates React `user` state (isLoggedIn: true)
        
5. Authenticated Requests (e.g. Save Plan, Load Dashboard):
   React sends Header: `Authorization: Bearer <token>` ───────> Node.js verifies JWT
```

---

## Step 1: Install Auth Dependencies in Your Backend

Open your terminal in the `server/` directory:

```powershell
cd c:\Users\deepa\OneDrive\Desktop\MMA\server
npm install bcryptjs jsonwebtoken
```

### What these packages do:
- **`bcryptjs`**: Cryptographic hash function. Passwords are never saved as plain text; they are salted and hashed irreversibly.
- **`jsonwebtoken`**: Creates and verifies cryptographically signed tokens containing the user's ID, which the frontend stores and sends on future requests.

---

## Step 2: Add JWT Secrets to Your `.env` File

Open `server/.env` and add:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb+srv://mma_admin:MySecurePassword123@cluster0.abcde.mongodb.net/smart_money_db?retryWrites=true&w=majority

# JWT Secrets (Use a strong random string)
JWT_SECRET=super_secret_smart_money_key_2026_finance_app
JWT_EXPIRE=30d
```

---

## Step 3: Update User Model with Password Hashing

Open `server/models/User.js` and add a pre-save hook and a password comparison method:

```javascript
// server/models/User.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter your name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please enter an email'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Please enter a password'],
      minlength: [6, 'Password must be at least 6 characters long'],
    },
  },
  {
    timestamps: true,
  }
);

// Encrypt password using bcrypt before saving
userSchema.pre('save', async function (next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to verify if entered password matches the hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
```

---

## Step 4: Create JWT Token Helper & Auth Controller

Inside `server/controllers/`, create `authController.js`:

```javascript
// server/controllers/authController.js
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Helper function to generate a signed JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // 2. Create new user (password is automatically hashed by Mongoose pre-save hook)
    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data received' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate user & get token (Login)
// @route   POST /api/auth/login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user by email
    const user = await User.findOne({ email });

    // 2. Check if user exists and password matches
    if (user && (await user.matchPassword(password))) {
      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user profile
// @route   GET /api/auth/me
export const getUserProfile = async (req, res) => {
  try {
    // req.user is set by the authMiddleware
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

---

## Step 5: Create Auth Protection Middleware

This middleware protects any route that requires a logged-in user (e.g. saving money plans, viewing personal dashboards).

Create `server/middleware/authMiddleware.js`:

```javascript
// server/middleware/authMiddleware.js
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  // Check if header contains "Authorization: Bearer <token>"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract token from "Bearer <token>"
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Fetch user from database and attach to request object (excluding password)
      req.user = await User.findById(decoded.id).select('-password');

      next();
    } catch (error) {
      console.error('JWT Verification Error:', error.message);
      return res.status(401).json({ message: 'Not authorized, token invalid or expired' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};
```

---

## Step 6: Create Routes & Mount in `server.js`

### 6.1 Create `server/routes/authRoutes.js`:
```javascript
// server/routes/authRoutes.js
import express from 'express';
import { registerUser, loginUser, getUserProfile } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getUserProfile); // Protected route

export default router;
```

### 6.2 Mount in `server/server.js`:
```javascript
// Add this in server/server.js
import authRoutes from './routes/authRoutes.js';

// Mount routes
app.use('/api/auth', authRoutes);
```

---

## Step 7: How to Connect to Your React Screens

Now in your React components, you can call these endpoints!

### 7.1 In `SignUpScreen.jsx` (Register User)
```javascript
const handleSignUpSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: fullName,
        email: email,
        password: password
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Registration failed');
      return;
    }

    // Save token & user info in localStorage
    localStorage.setItem('smm_token', data.token);
    localStorage.setItem('smm_user', JSON.stringify({ name: data.name, email: data.email }));

    // Notify parent App.jsx
    onSignUpSuccess({ name: data.name, email: data.email });
  } catch (err) {
    console.error('Sign up error:', err);
    alert('Unable to reach server. Check backend is running.');
  }
};
```

### 7.2 In `LoginScreen.jsx` (Login User)
```javascript
const handleLoginSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Invalid credentials');
      return;
    }

    // Save JWT token
    localStorage.setItem('smm_token', data.token);
    localStorage.setItem('smm_user', JSON.stringify({ name: data.name, email: data.email }));

    onLoginSuccess({ name: data.name, email: data.email });
  } catch (err) {
    console.error('Login error:', err);
  }
};
```

### 7.3 How to Call Protected Endpoints (e.g. Save Budget Plan)
Whenever you want to save or load user-specific data:
```javascript
const token = localStorage.getItem('smm_token');

const response = await fetch('http://localhost:5000/api/plans/save', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`, // Pass token here!
  },
  body: JSON.stringify(planData),
});
```

---

## Step 8: How to Test with Postman or cURL

### Test 1: Register User
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/register`
- **Body (raw JSON):**
  ```json
  {
    "name": "Deepak",
    "email": "deepak@test.com",
    "password": "Password123"
  }
  ```
- **Expected Response (201 Created):** Returns user details and a JWT token.

### Test 2: Login User
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/auth/login`
- **Body (raw JSON):**
  ```json
  {
    "email": "deepak@test.com",
    "password": "Password123"
  }
  ```
- **Expected Response (200 OK):** Returns new JWT token.

### Test 3: Get Protected Profile
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/auth/me`
- **Header:** `Authorization: Bearer <paste_token_here>`
- **Expected Response (200 OK):** Returns the user profile without password.

---

## Step 9: Common Issues & Security Rules

1. **Never store plain text passwords:** Always use `bcrypt.hash()`.
2. **Never expose `JWT_SECRET` in frontend:** Secret keys belong exclusively on the Node backend.
3. **Handle Expired Tokens in React:** If an API call returns `401 Unauthorized`, clear `localStorage.removeItem('smm_token')` and redirect the user back to `/login`.

---

## 📚 Complete Guide Summary
You now have all 3 guides ready:
1. **[docs/NODE_BACKEND_SETUP_GUIDE.md](file:///c:/Users/deepa/OneDrive/Desktop/MMA/docs/NODE_BACKEND_SETUP_GUIDE.md)**: Node & Express server setup
2. **[docs/MONGODB_CONNECTION_GUIDE.md](file:///c:/Users/deepa/OneDrive/Desktop/MMA/docs/MONGODB_CONNECTION_GUIDE.md)**: MongoDB Atlas & Mongoose setup
3. **[docs/AUTH_INTEGRATION_GUIDE.md](file:///c:/Users/deepa/OneDrive/Desktop/MMA/docs/AUTH_INTEGRATION_GUIDE.md)**: User Authentication with JWT & bcrypt
