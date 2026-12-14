<<<<<<< HEAD
const express =require('express')
const app= express()
const rootdir=require('./utils/pathutils')
const path =require('path')
const fs = require("fs");
const mongoose = require("mongoose");
=======

const express = require("express");
const app = express();

const rootdir = require("./utils/pathutils");
const path = require("path");
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b
const session = require("express-session");
const MongoStore = require("connect-mongo");
const bcrypt = require("bcryptjs");

<<<<<<< HEAD
require("dotenv").config();
=======
require("dotenv").config({
    path: path.join(__dirname, ".env"),
});
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b

const connectDB = require("./config/database");
const Admin = require("./models/Admin");

const galleryRoutes = require("./routes/galleryRoute");
const adminRoutes = require("./routes/adminRoute");

<<<<<<< HEAD

const PORT = process.env.PORT || 3001;

if (!process.env.MONGO_URI ||
    !process.env.SESSION_SECRET ||
    !process.env.ADMIN_EMAIL ||
    !process.env.ADMIN_PASSWORD) {
    throw new Error("Missing required environment variables in .env");
}

if (!fs.existsSync(path.join(rootdir, "uploads"))) {
    fs.mkdirSync(path.join(rootdir, "uploads"), { recursive: true });
}

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(rootdir, "views"));

=======
const PORT = process.env.PORT || 3001;

// Validate environment variables
const requiredEnv = [
    "MONGO_URI",
    "SESSION_SECRET",
    "ADMIN_EMAIL",
    "ADMIN_PASSWORD",
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
];

for (const key of requiredEnv) {
    if (!process.env[key]) {
        throw new Error(`Missing environment variable: ${key}`);
    }
}

// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Vercel proxy configuration
app.set("trust proxy", 1);
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

<<<<<<< HEAD
app.use(express.static(path.join(rootdir, "public")));

app.use("/uploads", express.static(path.join(rootdir, "uploads")));
=======
// Static files
app.use(express.static(path.join(__dirname, "public")));
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b

// Session configuration
app.use(
    session({
        name: "artashiyana.sid",
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,

        store: MongoStore.create({
            mongoUrl: process.env.MONGO_URI,
            collectionName: "sessions",
        }),

        cookie: {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 1000 * 60 * 60 * 24,
        },
    })
);

// Create initial admin account
const createAdmin = async () => {
    const email = process.env.ADMIN_EMAIL.trim().toLowerCase();

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
<<<<<<< HEAD
        console.log("Admin account already exists.");
=======
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b
        return;
    }

    const hashedPassword = await bcrypt.hash(
        process.env.ADMIN_PASSWORD,
        12
    );

    await Admin.create({
        email,
        password: hashedPassword,
    });

    console.log("Initial admin account created.");
};

<<<<<<< HEAD
=======
// Serverless initialization
let initializationPromise;

const initializeApp = async () => {
    await connectDB();
    await createAdmin();
};

app.use(async (req, res, next) => {
    try {
        if (!initializationPromise) {
            initializationPromise = initializeApp();
        }

        await initializationPromise;
        next();

    } catch (error) {
        initializationPromise = null;
        console.error("Initialization error:", error);
        next(error);
    }
});

>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b
// Routes
app.use("/", galleryRoutes);
app.use("/admin", adminRoutes);

<<<<<<< HEAD
app.use("/admin", require("./routes/adminRoute"));

=======
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b
// 404
app.use((req, res) => {
    res.status(404).send("404 - Page not found");
});

// Error handler
app.use((error, req, res, next) => {
    console.error(error);

    if (error instanceof require("multer").MulterError) {
        return res.status(400).send(
            error.code === "LIMIT_FILE_SIZE"
                ? "Image must be smaller than 5 MB."
                : "Image upload failed."
        );
    }

    if (error.message?.includes("Only JPG")) {
        return res.status(400).send(error.message);
    }

    res.status(500).send("Something went wrong.");
});

<<<<<<< HEAD
// Start server
const startServer = async () => {
    try {
        await connectDB();
        await createAdmin();

        app.listen(PORT, () => {
            console.log(`ArtAshiyana running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
=======
// Local development
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`ArtAshiyana running at http://localhost:${PORT}`);
    });
}

// Vercel
module.exports = app;
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b
