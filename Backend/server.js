
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const dns = require('dns');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');
const http = require('http');
const { Server } = require('socket.io');


const app = express();

app.use(
    cors({
        origin: 'http://localhost:5173',
        credentials: true,
    })
);

app.use(helmet());
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/tasks', require('./routes/taskRoutes'));
app.use('/api', require('./routes/uploadRoutes'));
app.use('/ai', require('./routes/aiRoutes'));

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send('Get API working successfully!');
});


// Error handler
app.use(errorHandler);

const PORT = 3000;

const startServer = async () => {
    try {
        await connectDB();

        const server = http.createServer(app);

        const io = new Server(server, {
            cors: {
                origin: 'http://localhost:5173',
                credentials: true,
            },
        });
        require('./sockets/chatSocket')(io);

        // CONNECTION 1: Display Socket ID and disconnect
        io.on("connection", (socket) => {
            console.log("User connected");
            console.log("Socket Id:", socket.id);

            socket.on("disconnect", () => {
                console.log("User disconnected");
            });
        });

        // CONNECTION 2: Receive chat messages
        io.on("connection", (socket) => {
            socket.on('send_message', (message) => {
                console.log('Message received:', message);
            });
        });

        // CONNECTION 3: Send welcome message
        io.on("connection", (socket) => {
            socket.emit('welcome', "Greeting from server to client");
        });
        io.on("connection",(socket)=>{
            socket.on('send_message',(message)=>{
                io.emit('receive_message',message)
            })
        })

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
