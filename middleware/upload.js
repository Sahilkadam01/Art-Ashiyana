<<<<<<< HEAD
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDirectory = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDirectory);
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1e9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    },
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
=======

const multer = require("multer");

const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b

    if (allowedTypes.includes(file.mimetype)) {
        return cb(null, true);
    }

    cb(new Error("Only JPG, PNG and WEBP images are allowed."));
};

const upload = multer({
<<<<<<< HEAD
    storage,
=======
    storage: multer.memoryStorage(),
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
});

<<<<<<< HEAD
module.exports = upload;
=======
module.exports = upload;
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b
