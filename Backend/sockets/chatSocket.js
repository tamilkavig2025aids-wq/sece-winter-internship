const jwt = require('jsonwebtoken');
const { parseCookie } = require('cookie');
const mongoose = require('mongoose');
const Message = require('../models/Message');
const User = require('../models/User');

const initializeChatSocket = (io) => {
    io.use((socket, next) => {
        try {
            const cookieHeader = socket.request.headers.cookie || '';
            const cookies = parseCookie(cookieHeader);
            const token = cookies.token;

            if (!token) {
                return next(new Error('Auth required'));
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            socket.userId = decoded.id;

            next();
        } catch (error) {
            console.error('Socket authentication error:', error.message);
            next(new Error(error.message));
        }
    });

    io.on('connection', (socket) => {
        console.log('Authenticated user connected:', socket.userId);

        socket.join(`user:${socket.userId}`);

        socket.on('chat_message', async (data, cb) => {
            try {
                const { receiverId, content } = data || {};

                if (!mongoose.Types.ObjectId.isValid(receiverId)) {
                    return cb?.({
                        success: false,
                        message: 'Invalid receiver ID'
                    });
                }

                if (typeof content !== 'string' || !content.trim()) {
                    return cb?.({
                        success: false,
                        message: 'Message content is required'
                    });
                }

                const receiverExists = await User.exists({
                    _id: receiverId
                });

                if (!receiverExists) {
                    return cb?.({
                        success: false,
                        message: 'Receiver not found'
                    });
                }

                const message = await Message.create({
                    sender: socket.userId,
                    receiver: receiverId,
                    content: content.trim()
                });

                // Send the message to the receiver.
                io.to(`user:${receiverId}`).emit(
                    'receive_msg',
                    message
                );

                // Send the message to the sender.
                io.to(`user:${socket.userId}`).emit(
                    'receive_msg',
                    message
                );

                cb?.({
                    success: true,
                    message
                });

            } catch (error) {
                console.error('Chat message error:', error);

                cb?.({
                    success: false,
                    message: error.message
                });
            }
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.userId);
        });
    });
};

module.exports = initializeChatSocket;