const express =require('express')
const app= express()
const rootdir=require('./utils/pathutils')
const path =require('path')
const fs = require("fs");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const bcrypt = require("bcryptjs");

require("dotenv").config();

const connectDB = require("./config/database");
const Admin = require("./models/Admin");

const galleryRoutes = require("./routes/galleryRoute");
const adminRoutes = require("./routes/adminRoute");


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


// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(rootdir, "public")));

app.use("/uploads", express.static(path.join(rootdir, "uploads")));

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
        console.log("Admin account already exists.");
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

// Routes
app.use("/", galleryRoutes);
app.use("/admin", adminRoutes);

app.use("/admin", require("./routes/adminRoute"));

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