# Step-by-Step Guide: Node.js & Express Backend Setup

> **Target:** Smart Money Manager (MMA)  
> **Purpose:** Step-by-step instructions to create, configure, and run a Node.js + Express backend server from scratch.  
> **Note:** All code snippets below are for you to follow and build yourself.

---

## 📋 Architecture Overview: How Frontend & Backend Connect

```text
┌─────────────────────────────────┐           HTTP Requests (JSON)           ┌─────────────────────────────────┐
│       React Frontend            │ ───────────────────────────────────────> │       Node.js Backend           │
│   (Vite - http://localhost:5173)│ <─────────────────────────────────────── │   (Express - http://localhost:5000)
└─────────────────────────────────┘             HTTP Responses               └─────────────────────────────────┘
                                                                                              │
                                                                                              ▼
                                                                             ┌─────────────────────────────────┐
                                                                             │       MongoDB Database          │
                                                                             │     (Atlas / Cloud or Local)    │
                                                                             └─────────────────────────────────┘
```

---

## Step 1: Choose Where to Put Your Backend

You have two recommended options:

- **Option A (Monorepo - Recommended):** Create a `server/` folder inside this current `MMA` workspace.
- **Option B (Separate Project):** Create a completely separate folder on your computer named `mma-server`.

Let's assume **Option A (`server/` folder inside `MMA`)** for simplicity.

---

## Step 2: Initialize Node.js in the Server Folder

Open PowerShell or your terminal:

```powershell
# 1. Make sure you are in your project root
cd c:\Users\deepa\OneDrive\Desktop\MMA

# 2. Create the server folder and navigate into it
mkdir server
cd server

# 3. Initialize a new Node.js package.json
npm init -y
```

---

## Step 3: Install Required Backend Packages

Run the following command inside the `server/` directory:

```powershell
npm install express cors dotenv
npm install -D nodemon
```

### What each package does:
- `express`: Minimalist, fast web framework for building REST APIs.
- `cors`: Cross-Origin Resource Sharing middleware (allows your React app at port 5173 to talk to Node at port 5000 without being blocked by browser security).
- `dotenv`: Loads environment variables from a `.env` file into `process.env`.
- `nodemon` (dev dependency): Automatically restarts the server whenever you save a file.

---

## Step 4: Configure `package.json` for ES Modules & Scripts

Open `server/package.json` and ensure you add `"type": "module"` and your scripts:

```json
{
  "name": "mma-backend",
  "version": "1.0.0",
  "type": "module",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.4.7",
    "express": "^4.21.2"
  },
  "devDependencies": {
    "nodemon": "^3.1.9"
  }
}
```

> **Why `"type": "module"`?**  
> This allows you to use modern `import express from 'express'` instead of `const express = require('express')`.

---

## Step 5: Create Environment Variables (`.env`)

Inside the `server/` folder, create a file named `.env`:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

> ⚠️ **Important:** Never commit `.env` to public GitHub repositories. Create a `.gitignore` inside `server/` containing:
> ```text
> node_modules
> .env
> ```

---

## Step 6: Create Your Main Server File (`server.js`)

Inside `server/`, create `server.js`:

```javascript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// 1. Load environment variables
dotenv.config();

// 2. Initialize Express application
const app = express();
const PORT = process.env.PORT || 5000;

// 3. Configure Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

// Body parser to accept JSON payloads from frontend
app.use(express.json());

// 4. Basic Health Check Route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Smart Money Manager API is running smoothly 🚀',
    timestamp: new Date().toISOString()
  });
});

// 5. Start Listening on Port
app.listen(PORT, () => {
  console.log(`✅ Server running in ${process.env.NODE_ENV || 'development'} mode on http://localhost:${PORT}`);
});
```

---

## Step 7: Test Your Server

In your terminal (inside `server/`):

```powershell
npm run dev
```

You should see:
```text
[nodemon] starting `node server.js`
✅ Server running in development mode on http://localhost:5000
```

Now open your browser or Postman and go to:  
👉 **`http://localhost:5000/api/health`**

You should see:
```json
{
  "status": "success",
  "message": "Smart Money Manager API is running smoothly 🚀",
  "timestamp": "2026-09-10T12:00:00.000Z"
}
```

---

## Step 8: Recommended Production Folder Structure

As your backend grows with MongoDB, authentication, and plans, organize your `server/` folder like this:

```text
server/
├── config/
│   └── db.js                 # MongoDB connection logic
├── controllers/
│   ├── authController.js     # User registration, login, logout logic
│   └── planController.js     # Saving & loading 50/30/20 plans
├── middleware/
│   ├── authMiddleware.js     # JWT token verification
│   └── errorMiddleware.js    # Centralized error handler
├── models/
│   ├── User.js               # Mongoose User schema
│   └── Plan.js               # Mongoose Budget Plan schema
├── routes/
│   ├── authRoutes.js         # /api/auth routes
│   └── planRoutes.js         # /api/plans routes
├── .env                      # Secret keys & connection strings
├── .gitignore                # Files to ignore (node_modules, .env)
├── package.json              # Backend dependencies
└── server.js                 # App entry point
```

---

## Step 9: How to Call Your Node API from React

Inside your React components (for example, in `src/features/auth/LoginScreen.jsx` or any screen):

```javascript
// Example using standard browser fetch:
async function checkBackend() {
  try {
    const response = await fetch('http://localhost:5000/api/health');
    const data = await response.json();
    console.log('Backend response:', data);
  } catch (error) {
    console.error('Error connecting to backend:', error);
  }
}
```

### Optional: Setup Vite Proxy (No need to type `http://localhost:5000` every time)
In your root `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
});
```
With this proxy, in React you can simply do: `fetch('/api/health')`!

---

## Step 10: Common Errors & How to Solve Them

| Error | Cause | Fix |
|---|---|---|
| `EADDRINUSE: address already in use :::5000` | Port 5000 is already taken by another process | Change `PORT=5001` in `.env` or kill the process using port 5000. |
| `Access-Control-Allow-Origin blocked (CORS)` | Frontend origin not permitted | Make sure `cors({ origin: 'http://localhost:5173' })` is configured before routes. |
| `Cannot find module ...` | Package not installed or missing file extension | Run `npm install <package>` and make sure relative imports have `.js` extension when using ES modules (e.g., `import db from './config/db.js'`). |
| `SyntaxError: Cannot use import statement outside a module` | Missing ESModule flag | Add `"type": "module"` in `server/package.json`. |

---

## 🎯 Next Step
Now that your Node.js backend is running, proceed to:
👉 **[docs/MONGODB_CONNECTION_GUIDE.md](file:///c:/Users/deepa/OneDrive/Desktop/MMA/docs/MONGODB_CONNECTION_GUIDE.md)** to connect your MongoDB database!
