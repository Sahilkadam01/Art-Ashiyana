
const express = require("express");
const path = require("path");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const bcrypt = require("bcryptjs");
const multer = require("multer");

require("dotenv").config({
    path: path.join(__dirname, ".env"),
});

const app = express();
const PORT = process.env.PORT || 3001;

// -----------------------------------
// ENVIRONMENT VARIABLES
// -----------------------------------

const requiredEnv = [
    "MONGO_URI",
    "SESSION_SECRET",
    "ADMIN_EMAIL",
    "ADMIN_PASSWORD",
];

for (const key of requiredEnv) {
    if (!process.env[key]) {
        throw new Error(`Missing environment variable: ${key}`);
    }
}

// -----------------------------------
// DATABASE AND MODELS
// -----------------------------------

const connectDB = require("./config/database");
const Admin = require("./models/Admin");

// -----------------------------------
// ROUTES
// -----------------------------------

const galleryRoutes = require("./routes/galleryRoute");
const adminRoutes = require("./routes/adminRoute");

// -----------------------------------
// EJS CONFIGURATION
// -----------------------------------

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.set("trust proxy", 1);

// -----------------------------------
// MIDDLEWARE
// -----------------------------------

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// -----------------------------------
// SESSION CONFIGURATION
// -----------------------------------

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

// -----------------------------------
// CREATE INITIAL ADMIN
// -----------------------------------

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

// -----------------------------------
// DATABASE INITIALIZATION
// -----------------------------------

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

// -----------------------------------
// APPLICATION ROUTES
// -----------------------------------

app.use("/", galleryRoutes);
app.use("/admin", adminRoutes);

// -----------------------------------
// 404 HANDLER
// -----------------------------------

app.use((req, res) => {
    res.status(404).send("404 - Page not found");
});

// -----------------------------------
// ERROR HANDLER
// -----------------------------------

app.use((error, req, res, next) => {
    console.error("Application error:", error);

    if (error instanceof multer.MulterError) {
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

// -----------------------------------
// LOCAL DEVELOPMENT
// -----------------------------------

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`ArtAshiyana running at http://localhost:${PORT}`);
    });
}

// -----------------------------------
// VERCEL EXPORT
// -----------------------------------

module.exports = app;