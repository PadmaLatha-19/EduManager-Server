const express = require('express');

const {
    register,
    login,
    getProfile
} = require('../controllers/authController');

const protect = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post(
    '/register',
    upload.single('profilePicture'),
    register
);

router.post('/login', login);

router.get('/profile', protect, getProfile);

module.exports = router;