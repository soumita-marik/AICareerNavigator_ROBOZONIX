# AI Career Navigator

A comprehensive AI career guidance platform with signup, assessment, and personalized career recommendations.

## Features

- **User Registration**: Sign up with different categories (School, College, Professional)
- **Personalized Welcome**: Dynamic welcome page based on user category
- **Career Assessment**: Interactive assessment to determine career paths
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Backend API**: Node.js/Express server with user management

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Backend Server

```bash
npm start
```

The server will run on `http://localhost:5000`

### 3. Open the Application

Open `index.html` in your browser or visit `http://localhost:5000`

## Project Structure

```
├── index.html          # Homepage
├── signup.html         # User registration page
├── welcome.html        # Personalized welcome page
├── assessment.html     # Career assessment page
├── style.css          # Shared styles
├── script.js          # Homepage JavaScript
├── server.js          # Backend server
├── package.json       # Dependencies
└── README.md          # This file
```

## API Endpoints

- `POST /signup` - Create new user account
- `GET /users` - Get all users (for debugging)
- `GET /health` - Server health check

## User Flow

1. **Homepage** → Click "Sign Up"
2. **Signup Page** → Fill form and submit
3. **Welcome Page** → Personalized greeting with user info
4. **Assessment Page** → Start career assessment
5. **Results** → (Future implementation)

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Styling**: Custom CSS with glassmorphism effects
- **Storage**: In-memory array (can be replaced with database)

## Development

To run in development mode with auto-restart:

```bash
npm run dev
```

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

MIT License - feel free to use this project for learning and development.






