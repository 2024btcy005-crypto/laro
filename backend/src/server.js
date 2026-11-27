const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const envLocalPath = path.resolve(__dirname, '../.env.local');
if (fs.existsSync(envLocalPath)) {
    dotenv.config({ path: envLocalPath });
    console.log('📝 Loaded environment variables from .env.local');
} else {
    dotenv.config();
}
const http = require('http');
const app = require('./app');
const { connectDB, sequelize } = require('./config/db');
const { Server } = require('socket.io');
const { setIo } = require('./services/socketService');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

// Setup Socket.io
const io = new Server(server, {
    cors: {
        origin: '*', // Adjust for production
    }
});

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Join room for specific customer or shop
    socket.on('join_room', (room) => {
        socket.join(room);
        console.log(`User ${socket.id} joined room ${room}`);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Store io instance for API controllers
setIo(io);
app.set('io', io);

// ── KEEP-ALIVE SELF-PING (prevents Render free tier from sleeping) ──
const https = require('https');

const SELF_URL = process.env.RENDER_EXTERNAL_URL || `http://localhost:${process.env.PORT || 5000}`;

const keepAlive = () => {
    const url = SELF_URL.startsWith('https') ? SELF_URL : `${SELF_URL}`;
    const lib = url.startsWith('https') ? https : http;

    lib.get(url, (res) => {
        console.log(`💓 Keep-alive ping → ${url} [${res.statusCode}]`);
    }).on('error', (err) => {
        console.warn(`⚠️  Keep-alive ping failed: ${err.message}`);
    });
};

// Ping every 14 minutes (Render sleeps after 15 min of inactivity)
const PING_INTERVAL_MS = 14 * 60 * 1000;

// Start server
const startServer = async () => {
    const dbConnected = await connectDB();

    // Sync DB only if connection succeeded
    try {
        await sequelize.sync({ alter: true });
        console.log('📦 Database tables synced (schema altered if needed).');
    } catch (syncErr) {
        console.warn('⚠️  DB sync failed:', syncErr.message);
    }

    server.listen(PORT, '0.0.0.0', () => {
        console.log(`🚀 Server running on port ${PORT} across all network interfaces`);

        // Start keep-alive pings after server is up
        setInterval(keepAlive, PING_INTERVAL_MS);
        console.log(`💓 Keep-alive enabled — pinging every 14 minutes`);
    });
};

startServer();
