const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

const fs = require('fs');

const uploadDir = path.join(__dirname, '../uploads');

fs.mkdirSync(uploadDir, {
    recursive: true
});


const extensions = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp'
};

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
    cb(null, uploadDir);
},

    filename: (req, file, cb) => {
        const filename =
            crypto.randomUUID() + extensions[file.mimetype];

        cb(null, filename);
    }
});

const fileFilter = (req, file, cb) => {
    if (extensions[file.mimetype]) {
        cb(null, true);
    } else {
        cb(new Error('Only JPG, PNG and WEBP images are allowed'));
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1,
        fields: 3
    }
});

module.exports = upload;