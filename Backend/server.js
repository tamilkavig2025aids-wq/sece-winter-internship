
require('dotenv').config({ quiet: true });

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');
const http = require('http');
const { Server } = require('socket.io');

const app = express();

const allowedOrigins = [
    'https://sece-winter-internship.vercel.app',
    'http://localhost:5173',
    'http://localhost:5174'
];

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(helmet());
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/tasks', require('./routes/taskRoutes'));
app.use('/api', require('./routes/uploadRoutes'));
app.use('/ai', require('./routes/aiRoutes'));
app.use('/pdf-chat', require('./routes/pdfChatRoutes'));
app.get('/api', (req, res) => {
    res.send('Get API working successfully!');
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    const server = http.createServer(app);

    const io = new Server(server, {
        cors: {
            origin: allowedOrigins,
            credentials: true
        }
    });

    require('./sockets/chatSocket')(io);

    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        socket.emit('welcome', 'Greeting from server to client');

        socket.on('send_message', (message) => {
            console.log('Message received:', message);
            io.emit('receive_message', message);
        });

        socket.on('disconnect', () => {
            console.log('User disconnected');
        });
    });

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

    return server;
};

if (require.main === module) {
    startServer();
}

module.exports = app;
