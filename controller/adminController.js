const Admin = require("../models/Admin");
const Artwork = require("../models/Artwork");
const bcrypt = require("bcryptjs");
const fs = require("fs/promises");
const path = require("path");
const rootdir=require('../utils/pathutils')



const uploadDirectory = path.join(rootdir, "../uploads");

// Admin login page
const getLogin = (req, res) => {
    if (req.session.adminId) {
        return res.redirect("/admin/dashboard");
    }

    res.render("admin/login", {
        error: null,
    });
};

// Admin login
const postLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({
            email: email?.trim().toLowerCase(),
        });

        if (!admin) {
            return res.status(401).render("admin/login", {
                error: "Invalid email or password.",
            });
        }

        const passwordMatch = await bcrypt.compare(
            password || "",
            admin.password
        );

        if (!passwordMatch) {
            return res.status(401).render("admin/login", {
                error: "Invalid email or password.",
            });
        }

        req.session.regenerate((error) => {
            if (error) {
                return res.status(500).send("Unable to create session.");
            }

            req.session.adminId = admin._id.toString();

            req.session.save((saveError) => {
                if (saveError) {
                    return res.status(500).send("Unable to save session.");
                }

                res.redirect("/admin/dashboard");
            });
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Login failed.");
    }
};

// Admin dashboard
const getDashboard = async (req, res) => {
    try {
        const artworks = await Artwork.find()
            .sort({ createdAt: -1 })
            .lean();

        res.render("admin/dashboard", {
            artworks,
            error: null,
            success: req.query.success || null,
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to load dashboard.");
    }
};

// Admin upload page
const getUploadPage = (req, res) => {
    res.render("admin/upload", {
        error: null,
    });
};

// Add artwork


const addArtwork = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send("Please select an image.");
        }

        const artwork = new Artwork({
            image: `/uploads/${req.file.filename}`
        });

        await artwork.save();

        return res.redirect("/admin/dashboard?success=Artwork-uploaded");

    } catch (error) {
        if (req.file) {
            await fs.unlink(req.file.path).catch(() => {});
        }

        console.error("Artwork Upload Error:", error);
        return res.status(500).send(error.message);
    }
};



// Delete artwork
const deleteArtwork = async (req, res) => {
    try {
        const artwork = await Artwork.findById(req.params.id);

        if (!artwork) {
            return res.status(404).send("Artwork not found.");
        }

        await Artwork.findByIdAndDelete(artwork._id);

        const filename = path.basename(artwork.image);
        const imagePath = path.join(uploadDirectory, filename);

        await fs.unlink(imagePath).catch((error) => {
            if (error.code !== "ENOENT") {
                console.error("Image deletion error:", error);
            }
        });

        res.redirect("/admin/dashboard?success=Artwork%20deleted");

    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to delete artwork.");
    }
};

// Admin logout
const logout = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).send("Unable to log out.");
        }

        res.clearCookie("artashiyana.sid");
        res.redirect("/admin/login");
    });
};

module.exports = {
    getLogin,
    postLogin,
    getDashboard,
    getUploadPage,
    addArtwork,
    deleteArtwork,
    logout,
};