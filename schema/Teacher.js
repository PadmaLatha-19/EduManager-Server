const mongoose = require('mongoose');

const TeacherSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    department: {
        type: String,
        required: true
    },
    experience: {
        type: Number,
        min: 0
    }
});

module.exports = mongoose.model('Teacher', TeacherSchema);