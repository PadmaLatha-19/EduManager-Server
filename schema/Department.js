const mongoose = require('mongoose');

const DepartmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    departmentCode: {
        type: String,
        required: true,
        unique: true
    },
    hod: {
        type: String,
        required: true
    },
    establishedYear: {
        type: Number
    }
});

module.exports = mongoose.model('Department', DepartmentSchema);