require('dotenv').config();

if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is required');
}

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const multer = require('multer');
const cors = require('cors');

const studentRoutes = require('./routes/studentRoutes');
const parentRoutes = require('./routes/parentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const courseRoutes = require('./routes/courseRoutes');
const authRoutes = require('./routes/authRoutes');
const protect = require('./middleware/authMiddleware');

const app = express();

const allowedOrigins = [
    'http://localhost:5173',
    process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json());

app.use('/uploads', express.static(
    path.join(__dirname, 'uploads'),
    {
        setHeaders: res => {
            res.setHeader('X-Content-Type-Options', 'nosniff');
        }
    }
));

app.use('/api/auth', authRoutes);

app.use('/api/students', protect, studentRoutes);
app.use('/api/parents', protect, parentRoutes);
app.use('/api/teachers', protect, teacherRoutes);
app.use('/api/departments', protect, departmentRoutes);
app.use('/api/courses', protect, courseRoutes);

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            message: err.code === 'LIMIT_FILE_SIZE'
                ? 'Profile picture must not exceed 2 MB'
                : err.message
        });
    }

    if (err.message === 'Only JPG, PNG and WEBP images are allowed') {
        return res.status(400).json({
            message: err.message
        });
    }

    console.error(err);

    res.status(500).json({
        message: 'Internal server error'
    });
});

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('DB Connected');

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('DB connection error:', err);
        process.exit(1);
    });