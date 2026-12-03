
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const errorHandler = require('./middleware/errorMiddleware');

const app = express();

// CORS Configuration
app.use(
    cors({
        origin: 'http://localhost:5174',
        credentials: true,
    })
);

// Middleware
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Test Route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Backend server is running successfully'
    });
});

// Authentication Routes
app.use('/auth', require('./routes/authRoutes'));

// Task Routes
app.use('/tasks', require('./routes/taskRoutes'));

// Upload Routes
app.use('/api', require('./routes/uploadRoutes'));
app.use('/ai',require('./routes/aiRoutes'))

// API Test Route
app.get('/api', (req, res) => {
    res.status(200).json({
        message: 'API is working successfully'
    });
});

// Error Handling Middleware (keep this last)
app.use(errorHandler);

// Start Server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(3000, () => {
            console.log('================================');
            console.log('MongoDB connected successfully');
            console.log('Server running on port 3000');
            console.log('Frontend: http://localhost:5173');
            console.log('================================');
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
