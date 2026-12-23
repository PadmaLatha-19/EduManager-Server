const jwt = require('jsonwebtoken');
const User = require('../schema/User');

const protect = async (req, res, next) => {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Access denied. Token required'
        });
    }

    const token = authorization.split(' ')[1];

    let decoded;

    try {
        decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }

    try {
        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: 'User not found'
            });
        }

        req.user = user;

        next();

    } catch (error) {
        res.status(500).json({
            message: 'Authentication failed'
        });
    }
};

module.exports = protect;