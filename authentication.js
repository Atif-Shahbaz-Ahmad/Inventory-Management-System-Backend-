const jwt = require('jsonwebtoken');
const JWT_SECRET = 'mysecretkey';

const authenticateToken = (req, res, next) => {
    // Get the token from Authorization header
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(403).json({ message: 'Access denied. No token provided.' });
    }

    // Verify the token
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

const authorizeRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: `Access denied. Role '${req.user?.role}' is not authorized.` });
        }
        next();
    };
};

module.exports = { authenticateToken, authorizeRole };