const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { verifyToken, verifyAdmin, RUNTIME_JWT_SECRET } = require('../middleware/auth');

function escapeRegex(str) {
    return String(str || '').replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
}

// In-memory brute-force rate limiter for auth endpoints (max 10 attempts per 15 minutes per IP)
const authAttempts = new Map();
function authRateLimiter(req, res, next) {
    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    const now = Date.now();
    const windowMs = 15 * 60 * 1000;
    const record = authAttempts.get(ip) || { count: 0, resetAt: now + windowMs };
    if (now > record.resetAt) {
        record.count = 0;
        record.resetAt = now + windowMs;
    }
    record.count += 1;
    authAttempts.set(ip, record);
    if (record.count > 10) {
        return res.status(429).json({ message: 'Too many authentication attempts. Please try again after 15 minutes.' });
    }
    next();
}

// Register a new admin (SECURED: requires existing admin JWT, configured env ADMIN_REGISTER_KEY, or first-time bootstrap)
router.post('/register', authRateLimiter, async (req, res) => {
    try {
        const { username, password, adminKey } = req.body || {};

        const configuredSecret = process.env.ADMIN_REGISTER_KEY;
        const providedKey = adminKey || req.header('x-admin-key');

        let isAuthorized = false;

        // 1. Authorized via environment-configured master secret registration key
        if (configuredSecret && providedKey && providedKey === configuredSecret) {
            isAuthorized = true;
        }

        // 2. Authorized via existing logged-in admin token
        if (!isAuthorized) {
            let token = req.header('auth-token');
            if (!token && req.header('authorization')) {
                const parts = req.header('authorization').split(' ');
                if (parts.length === 2 && parts[0].toLowerCase() === 'bearer') {
                    token = parts[1];
                } else if (parts.length === 1) {
                    token = parts[0];
                }
            }

            if (token) {
                try {
                    const verified = jwt.verify(token, RUNTIME_JWT_SECRET);
                    if (verified && verified.isAdmin) {
                        isAuthorized = true;
                    }
                } catch (e) {
                    // Token invalid or expired
                }
            }
        }

        // 3. First-time system bootstrap: allow initial admin if zero users exist in the database
        if (!isAuthorized) {
            const userCount = await User.countDocuments();
            if (userCount === 0) {
                isAuthorized = true;
            }
        }

        if (!isAuthorized) {
            return res.status(403).json({
                message: 'Access Denied: Admin registration is protected. An authorized admin session or valid ADMIN_REGISTER_KEY is required.'
            });
        }

        // Validate payload fields
        if (!username || typeof username !== 'string' || username.trim().length < 3 || username.trim().length > 64) {
            return res.status(400).json({ message: 'Username must be between 3 and 64 characters long.' });
        }
        if (!password || typeof password !== 'string' || password.length < 8) {
            return res.status(400).json({ message: 'Password must be at least 8 characters long.' });
        }

        // Check if username already exists (escape regex metacharacters to prevent ReDoS)
        const trimmedUsername = username.trim();
        const existingUser = await User.findOne({ username: new RegExp('^' + escapeRegex(trimmedUsername) + '$', 'i') });
        if (existingUser) {
            return res.status(400).json({ message: 'Username is already taken.' });
        }

        // Hash password securely
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = new User({
            username: trimmedUsername,
            password: hashedPassword,
            isAdmin: true
        });

        await user.save();
        res.status(201).json({
            message: 'Admin user created successfully',
            user: {
                id: user._id,
                username: user.username,
                isAdmin: user.isAdmin
            }
        });
    } catch (err) {
        res.status(500).json({ message: 'Registration failed' });
    }
});

// Login
router.post('/login', authRateLimiter, async (req, res) => {
    try {
        const { username, password } = req.body || {};

        if (!username || typeof username !== 'string' || !password || typeof password !== 'string') {
            return res.status(400).json({ message: 'Username and password are required' });
        }

        // Check if user exists (escaped regex prevents ReDoS)
        const user = await User.findOne({ username: new RegExp('^' + escapeRegex(username.trim()) + '$', 'i') });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Validate password
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Create and assign token
        const token = jwt.sign(
            { _id: user._id, username: user.username, isAdmin: user.isAdmin },
            RUNTIME_JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({ token, username: user.username, isAdmin: user.isAdmin });
    } catch (err) {
        res.status(500).json({ message: 'Authentication error' });
    }
});

// Verify token route
router.get('/verify', verifyToken, (req, res) => {
    res.json({ message: 'Valid token', user: req.user });
});

router.verifyToken = verifyToken;
router.verifyAdmin = verifyAdmin;
module.exports = router;
