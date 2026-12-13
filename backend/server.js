const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.disable('x-powered-by');

// Strict CORS allowlist (never blind wildcard in production)
const defaultAllowedOrigins = [
    'https://www.cssprepcentral.com',
    'https://cssprepcentral.com',
    'http://localhost:3000',
    'http://localhost:5000',
    'http://localhost:5500',
    'http://localhost:8000',
    'http://localhost:8080',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5000',
    'http://127.0.0.1:5500',
    'http://127.0.0.1:8000',
    'http://127.0.0.1:8080'
];
const envOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
const allowedOrigins = new Set([...defaultAllowedOrigins, ...envOrigins]);

// Security headers middleware
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
    next();
});

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.has(origin)) {
            return callback(null, true);
        }
        return callback(new Error('Origin not allowed by CORS policy'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'auth-token', 'x-admin-key']
}));

app.use(express.json({ limit: '250kb' }));

// Database Connection: Only connect if valid URI is supplied; fail gracefully without crashing
mongoose.set('bufferCommands', false);
if (process.env.MONGODB_URI) {
    mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 3000 })
        .then(() => console.log('MongoDB Connected successfully'))
        .catch(err => console.warn('MongoDB connection warning:', err.message));
} else {
    console.log('No MONGODB_URI provided in environment. Running in standalone API mode.');
}

// Root Route: API Health and Information
app.get('/', (req, res) => {
    res.status(200).json({
        status: 'online',
        service: 'CSS Prep Central Backend API',
        version: '1.1.0',
        timestamp: new Date().toISOString()
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        uptime: process.uptime(),
        mongoStatus: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    });
});

// Allow non-DB public submission endpoints (/api/contact, /api/report-error) even in standalone mode;
// fast-fail DB-backed /api/* routes with 503 when MongoDB is disconnected.
const STANDALONE_PATHS = new Set(['/contact', '/report-error']);
app.use('/api', (req, res, next) => {
    if (STANDALONE_PATHS.has(req.path)) {
        return next();
    }
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            status: 'standalone',
            mongoStatus: 'disconnected',
            message: 'Database service unavailable.'
        });
    }
    next();
});

// Mount API Routes safely
try {
    const apiRoutes = require('./routes/api');
    const authRoutes = require('./routes/auth');
    app.use('/api', apiRoutes);
    app.use('/api/auth', authRoutes);
} catch (err) {
    console.error('Error mounting API routes:', err.message);
}

// 404 Handler for undefined API routes
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        path: req.originalUrl
    });
});

// Global Error Handler (never expose internal stack traces to clients)
app.use((err, req, res, next) => {
    if (err && err.message === 'Origin not allowed by CORS policy') {
        return res.status(403).json({ error: 'Forbidden origin' });
    }
    console.error('Unhandled server error:', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: 'An unexpected error occurred.'
    });
});

// Listen on PORT only when executed directly (Vercel Serverless imports app via api/index.js)
if (require.main === module) {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    });
}

module.exports = app;
