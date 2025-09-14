# 🔐 AI Career Navigator - Authentication System Guide

## Overview
This document explains how user authentication works in the AI Career Navigator application, including the complete flow from signup to protected resource access.

## 🏗️ Architecture

### Project Structure
```
final/
├── server/                 # Backend server files
│   ├── server.js          # Main Express server
│   ├── database.js        # Database setup and helpers
│   ├── package.json       # Server dependencies
│   └── node_modules/      # Server dependencies
├── *.html                 # Frontend pages
├── style.css             # Frontend styles
└── AUTHENTICATION_GUIDE.md # This documentation
```

## 🔄 Authentication Flow

### 1. User Registration Process

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant S as Server
    participant D as Database

    U->>F: Fill signup form
    F->>S: POST /signup
    S->>S: Validate input data
    S->>S: Hash password with bcrypt
    S->>D: Save user to database
    D-->>S: Return user data
    S-->>F: Return success + user data
    F->>F: Store user in localStorage
    F->>F: Redirect to profile
```

**Step-by-step:**
1. User fills out signup form with email, password, and profile info
2. Frontend sends POST request to `/signup` endpoint
3. Server validates required fields and checks for existing email
4. Password is hashed using bcrypt with salt rounds of 10
5. User data is saved to SQLite database
6. Server returns user data (excluding password hash)
7. Frontend stores user data in localStorage
8. User is redirected to profile page

### 2. User Login Process

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant S as Server
    participant D as Database

    U->>F: Enter email/password
    F->>S: POST /login
    S->>D: Find user by email
    D-->>S: Return user data
    S->>S: Compare password with bcrypt
    S->>S: Generate JWT token
    S-->>F: Return user + JWT token
    F->>F: Store user + token in localStorage
    F->>F: Redirect to profile
```

**Step-by-step:**
1. User enters email and password
2. Frontend sends POST request to `/login` endpoint
3. Server finds user by email in database
4. Server compares provided password with stored hash using bcrypt
5. If valid, server generates JWT token with user info
6. Server returns user data and JWT token
7. Frontend stores both in localStorage
8. User is redirected to profile page

### 3. Protected Route Access

```mermaid
sequenceDiagram
    participant F as Frontend
    participant S as Server
    participant M as Auth Middleware
    participant D as Database

    F->>S: Request with JWT token
    S->>M: Check Authorization header
    M->>M: Verify JWT signature
    M->>M: Check token expiration
    M->>S: Add user to request
    S->>D: Query database
    D-->>S: Return data
    S-->>F: Return protected data
```

**Step-by-step:**
1. Frontend makes request with JWT token in Authorization header
2. Server's authentication middleware extracts token
3. Middleware verifies JWT signature and checks expiration
4. If valid, user info is added to request object
5. Protected route handler processes request with user context
6. Data is returned to frontend

## 🛠️ Technical Implementation

### Backend (Node.js + Express)

#### Dependencies
```json
{
  "express": "^4.21.2",
  "sqlite3": "^5.1.6",
  "bcrypt": "^5.1.1",
  "jsonwebtoken": "^9.0.2",
  "cors": "^2.8.5",
  "body-parser": "^1.20.3"
}
```

#### JWT Configuration
```javascript
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const tokenExpiration = '24h'; // Tokens expire in 24 hours
```

#### Password Hashing
```javascript
const saltRounds = 10;
const passwordHash = await bcrypt.hash(password, saltRounds);
const isValidPassword = await bcrypt.compare(password, storedHash);
```

#### Authentication Middleware
```javascript
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ success: false, message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};
```

### Frontend (HTML + JavaScript)

#### Token Storage
```javascript
// Store authentication data
localStorage.setItem('currentUser', JSON.stringify(userData));
localStorage.setItem('authToken', jwtToken);

// Retrieve authentication data
const user = JSON.parse(localStorage.getItem('currentUser'));
const token = localStorage.getItem('authToken');
```

#### Making Authenticated Requests
```javascript
const response = await fetch('/api/protected-route', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  passwordHash TEXT NOT NULL,
  category TEXT NOT NULL,
  institutionName TEXT,
  passingYear INTEGER,
  graduationYear INTEGER,
  experienceLevel TEXT,
  newsletter BOOLEAN DEFAULT 0,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Results Table
```sql
CREATE TABLE results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER NOT NULL,
  careerPath TEXT NOT NULL,
  skills TEXT NOT NULL,
  assessmentData TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users (id)
);
```

### Bookmarks Table
```sql
CREATE TABLE bookmarks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER NOT NULL,
  resourceId TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users (id)
);
```

## 🔒 Security Features

### Password Security
- **Hashing**: Passwords are hashed using bcrypt with 10 salt rounds
- **No Plain Text**: Passwords are never stored in plain text
- **Salt**: Each password gets a unique salt for additional security

### JWT Token Security
- **Expiration**: Tokens expire after 24 hours
- **Signature Verification**: All tokens are cryptographically signed
- **Secret Key**: Strong secret key for token signing (should be environment variable in production)

### API Security
- **CORS**: Cross-Origin Resource Sharing enabled for frontend access
- **Input Validation**: All inputs are validated before processing
- **SQL Injection Protection**: Using parameterized queries
- **Rate Limiting**: Can be added for production use

## 🚀 API Endpoints

### Public Endpoints
- `POST /signup` - User registration
- `POST /login` - User login
- `GET /health` - Server health check
- `GET /resources/:career` - Get learning resources

### Protected Endpoints (Require JWT)
- `GET /results/:userId` - Get user's career results
- `POST /results` - Save career assessment result
- `GET /bookmarks/:userId` - Get user's bookmarks
- `POST /bookmarks` - Add bookmark
- `DELETE /bookmarks/:userId/:resourceId` - Remove bookmark

### Comparison Endpoint
- `GET /compare?user1=ID1&user2=ID2` - Compare two users' results

## 🔧 Running the Application

### Start the Server
```bash
cd server
npm install
npm start
```

### Access the Application
- Frontend: http://localhost:5000
- API Base: http://localhost:5000/api

## 🐛 Debugging Authentication

### Check Token Validity
```javascript
// In browser console
const token = localStorage.getItem('authToken');
console.log('Token:', token);

// Decode JWT payload (for debugging only)
const payload = JSON.parse(atob(token.split('.')[1]));
console.log('Token payload:', payload);
```

### Common Issues
1. **Token Expired**: Check token expiration time
2. **Invalid Token**: Verify token format and signature
3. **CORS Issues**: Ensure server CORS is properly configured
4. **Database Connection**: Check SQLite database file exists

## 🔄 Session Management

### Token Refresh
Currently, tokens expire after 24 hours. For production, implement:
- Refresh token mechanism
- Automatic token renewal
- Graceful logout on token expiration

### Logout Process
```javascript
function logout() {
  localStorage.removeItem('currentUser');
  localStorage.removeItem('authToken');
  localStorage.removeItem('tokenExpiration');
  window.location.href = 'login.html';
}
```

## 📱 Frontend Authentication States

### Login State Check
```javascript
function isLoggedIn() {
  const user = localStorage.getItem('currentUser');
  const token = localStorage.getItem('authToken');
  return !!(user && token);
}
```

### Redirect Logic
```javascript
// Redirect to login if not authenticated
if (!isLoggedIn()) {
  window.location.href = 'login.html';
}
```

## 🚨 Security Best Practices

### For Production
1. **Environment Variables**: Store JWT secret in environment variables
2. **HTTPS**: Use HTTPS for all communications
3. **Rate Limiting**: Implement rate limiting for login attempts
4. **Input Sanitization**: Sanitize all user inputs
5. **Token Rotation**: Implement token rotation for long-lived sessions
6. **Audit Logging**: Log authentication events for security monitoring

### Current Implementation Status
- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ Input validation
- ✅ CORS configuration
- ⚠️ Environment variables (needs production setup)
- ⚠️ Rate limiting (not implemented)
- ⚠️ HTTPS (development only)

## 📊 Authentication Flow Diagram

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   User      │    │  Frontend   │    │   Server    │    │  Database   │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │                   │
       │ 1. Enter Creds    │                   │                   │
       ├──────────────────▶│                   │                   │
       │                   │ 2. POST /login    │                   │
       │                   ├──────────────────▶│                   │
       │                   │                   │ 3. Query User     │
       │                   │                   ├──────────────────▶│
       │                   │                   │ 4. User Data      │
       │                   │                   │◀──────────────────┤
       │                   │                   │ 5. Verify Pass    │
       │                   │                   │                   │
       │                   │                   │ 6. Generate JWT   │
       │                   │                   │                   │
       │                   │ 7. User + Token   │                   │
       │                   │◀──────────────────┤                   │
       │ 8. Redirect       │                   │                   │
       │◀──────────────────┤                   │                   │
       │                   │                   │                   │
       │ 9. Protected Req  │                   │                   │
       ├──────────────────▶│                   │                   │
       │                   │ 10. Auth Header   │                   │
       │                   ├──────────────────▶│                   │
       │                   │                   │ 11. Verify Token  │
       │                   │                   │                   │
       │                   │ 12. Protected Data│                   │
       │                   │◀──────────────────┤                   │
       │ 13. Display Data  │                   │                   │
       │◀──────────────────┤                   │                   │
```

This authentication system provides a secure, scalable foundation for the AI Career Navigator application with proper user management, data protection, and session handling.

