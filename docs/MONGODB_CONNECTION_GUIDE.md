# Step-by-Step Guide: MongoDB Database Connection

> **Target:** Smart Money Manager (MMA)  
> **Purpose:** Complete start-to-finish instructions to connect your Node.js backend to a MongoDB database using Mongoose ODM.  
> **Note:** All code snippets below are for you to follow and build yourself.

---

## 📋 Overview

```text
┌─────────────────────────────────┐        Mongoose ODM         ┌─────────────────────────────────┐
│       Node.js Backend           │ ──────────────────────────> │       MongoDB Atlas (Cloud)     │
│   (server.js + config/db.js)    │ <────────────────────────── │    Database: `smart_money_db`   │
└─────────────────────────────────┘      Connection String      └─────────────────────────────────┘
```

---

## Step 1: Set Up a Free Cloud Database on MongoDB Atlas

MongoDB Atlas provides a 100% free cloud tier (M0 Sandbox) with 512 MB storage — perfect for development and production testing.

### 1.1 Create an Account
1. Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Sign up with Google or your email.

### 1.2 Create a Free Cluster
1. Choose the **Free (M0)** tier.
2. Select your Cloud Provider (AWS) and closest Region (e.g., `ap-south-1 Mumbai` if in India).
3. Name your cluster (e.g., `Cluster0`).
4. Click **Create Deployment**.

### 1.3 Create a Database User
1. In the "Quickstart" or **Security → Database Access**:
2. Set **Authentication Method:** Password.
3. Choose a Username: e.g., `mma_admin`.
4. Choose a strong Password: e.g., `MySecurePassword123` (Save this!).
   > ⚠️ **Caution:** Avoid special characters like `@`, `:`, `/` in the password because they interfere with MongoDB URIs, or URL-encode them.
5. Set Role to **Read and write to any database**.
6. Click **Create User**.

### 1.4 Whitelist Your Network IP Address
1. Go to **Security → Network Access**.
2. Click **Add IP Address**.
3. Choose **Allow Access from Anywhere** (`0.0.0.0/0`) during development, or **Add Current IP Address**.
4. Click **Confirm**.

### 1.5 Get Your MongoDB Connection URI String
1. Go to **Database → Clusters** and click **Connect**.
2. Select **Drivers** (Node.js).
3. Copy the connection string. It will look like this:
   ```text
   mongodb+srv://mma_admin:<db_password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   ```
4. Replace `<db_password>` with your actual password, and append your database name before the `?` (e.g., `/smart_money_db`):
   ```text
   mongodb+srv://mma_admin:MySecurePassword123@cluster0.abcde.mongodb.net/smart_money_db?retryWrites=true&w=majority
   ```

---

## Step 2: Install Mongoose in Your Backend

Open your terminal in the `server/` directory:

```powershell
cd c:\Users\deepa\OneDrive\Desktop\MMA\server
npm install mongoose
```

### What is Mongoose?
Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It gives you schema validation, relationship modeling, and easy querying methods (`User.create()`, `User.findOne()`, etc.).

---

## Step 3: Add `MONGO_URI` to Your `.env` File

Open `server/.env` and add your connection string:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Replace with your real MongoDB Atlas URI:
MONGO_URI=mongodb+srv://mma_admin:MySecurePassword123@cluster0.abcde.mongodb.net/smart_money_db?retryWrites=true&w=majority
```

---

## Step 4: Create the Database Connection Module (`config/db.js`)

Inside `server/`, create a folder named `config/` and inside it create `db.js`:

```javascript
// server/config/db.js
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`🍃 MongoDB Connected: ${conn.connection.host}`);
    console.log(`📦 Database Name: ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // Exit process with failure
    process.exit(1);
  }
};

export default connectDB;
```

---

## Step 5: Connect MongoDB in `server.js`

Open your `server/server.js` and call `connectDB()` before starting the server:

```javascript
// server/server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

// 1. Load environment variables
dotenv.config();

// 2. Connect to MongoDB Database
connectDB();

// 3. Initialize Express
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', db: 'MongoDB connected' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
```

---

## Step 6: Test the Connection

In your terminal inside `server/`:

```powershell
npm run dev
```

If successful, you will see in the terminal:
```text
[nodemon] starting `node server.js`
🚀 Server running on http://localhost:5000
🍃 MongoDB Connected: cluster0-shard-00-00.abcde.mongodb.net
📦 Database Name: smart_money_db
```

---

## Step 7: Create Schemas for Smart Money Manager

Inside `server/`, create a folder named `models/`.

### 7.1 User Model (`models/User.js`)
```javascript
// server/models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

const User = mongoose.model('User', userSchema);
export default User;
```

### 7.2 Budget Plan Model (`models/Plan.js`)
This models the 50/30/20 allocation data generated in the onboarding flow:

```javascript
// server/models/Plan.js
import mongoose from 'mongoose';

const planSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    ruleName: {
      type: String,
      default: 'Adaptive 50/30/20 Rule',
    },
    monthlyIncome: {
      type: Number,
      required: true,
    },
    payFrequency: {
      type: String,
      default: 'Monthly',
    },
    fixedExpenses: [
      {
        id: String,
        name: String,
        sub: String,
        amount: Number,
      },
    ],
    categories: [
      {
        id: String,      // 'needs' | 'savings' | 'emergency' | 'wants' | 'flex'
        name: String,
        amount: Number,
        pct: Number,
      },
    ],
    totalPct: {
      type: Number,
      default: 100,
    },
  },
  {
    timestamps: true,
  }
);

const Plan = mongoose.model('Plan', planSchema);
export default Plan;
```

---

## Step 8: Common MongoDB Connection Errors & Solutions

| Error | Root Cause | How to Fix |
|---|---|---|
| `MongooseServerSelectionError: connection timed out` | IP Address not whitelisted | In MongoDB Atlas → **Network Access** → Click **Add IP Address** → Choose **Allow access from anywhere (`0.0.0.0/0`)**. |
| `MongoServerError: bad auth : Authentication failed` | Wrong username or password | Check your password in `.env`. If your password has `@` or `#`, either change the password to letters/numbers or URL-encode special characters (e.g., `@` becomes `%40`). |
| `MongoParseError: Invalid connection string` | URI format missing `mongodb+srv://` | Verify connection string starts with `mongodb+srv://` and includes the `/database_name` before query parameters. |
| `MongooseError: Operation buffering timed out` | Database disconnected while queries ran | Ensure `await mongoose.connect()` has finished successfully before any controller executes a query. |

---

## 🎯 Next Step
Now that your MongoDB database is connected and models are defined, proceed to:
👉 **[docs/AUTH_INTEGRATION_GUIDE.md](file:///c:/Users/deepa/OneDrive/Desktop/MMA/docs/AUTH_INTEGRATION_GUIDE.md)** to implement user registration, password encryption, and login with JWT!
