
const Admin = require("../models/Admin");
const Artwork = require("../models/Artwork");
const bcrypt = require("bcryptjs");
const cloudinary = require("../config/cloudinary");
const uploadImage = require("../utils/uploadImage");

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
    let uploadedImage;

    try {
        const { title, category, year, description } = req.body;

        if (!req.file) {
            return res.status(400).send("Please select an image.");
        }

        uploadedImage = await uploadImage(req.file);

        const artwork = new Artwork({
            image: uploadedImage.secure_url,
            imagePublicId: uploadedImage.public_id,
            title,
            category,
            year,
            description,
        });

        await artwork.save();

        res.redirect("/admin/dashboard?success=Artwork-uploaded");

    } catch (error) {
    console.error("========== ARTWORK UPLOAD ERROR ==========");
    console.error("Message:", error.message);
    console.error("Name:", error.name);
    console.error("HTTP Code:", error.http_code);
    console.error("Full Error:", error);
    console.error("===========================================");

    if (uploadedImage?.public_id) {
        await cloudinary.uploader
            .destroy(uploadedImage.public_id)
            .catch((cleanupError) => {
                console.error("Cloudinary cleanup error:", cleanupError);
            });
    }

    res.status(500).send("Unable to upload artwork. Check server logs.");
}
};

// Edit artwork page
const getEditPage = async (req, res) => {
    try {
        const artwork = await Artwork.findById(req.params.id);

        if (!artwork) {
            return res.status(404).send("Artwork not found.");
        }

        res.render("admin/edit", {
            artwork,
            error: null,
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to load edit page.");
    }
};

// Edit artwork
const editArtwork = async (req, res) => {
    let uploadedImage;

    try {
        const { title, category, year, description } = req.body;

        const artwork = await Artwork.findById(req.params.id);

        if (!artwork) {
            return res.status(404).send("Artwork not found.");
        }

        artwork.title = title;
        artwork.category = category;
        artwork.year = year;
        artwork.description = description;

        if (req.file) {
            uploadedImage = await uploadImage(req.file);

            const oldImagePublicId = artwork.imagePublicId;

            artwork.image = uploadedImage.secure_url;
            artwork.imagePublicId = uploadedImage.public_id;

            await artwork.save();

            if (oldImagePublicId) {
                await cloudinary.uploader.destroy(oldImagePublicId)
                    .catch(console.error);
            }

        } else {
            await artwork.save();
        }

        res.redirect("/admin/dashboard?success=Artwork-updated");

    } catch (error) {
        if (uploadedImage?.public_id) {
            await cloudinary.uploader.destroy(uploadedImage.public_id)
                .catch(console.error);
        }

        console.error("Artwork Update Error:", error);
        res.status(500).send("Unable to update artwork.");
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

        if (artwork.imagePublicId) {
            await cloudinary.uploader.destroy(artwork.imagePublicId);
        }

        res.redirect("/admin/dashboard?success=Artwork-deleted");

    } catch (error) {
        console.error("Artwork Delete Error:", error);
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
    getEditPage,
    addArtwork,
    editArtwork,
    deleteArtwork,
    logout,
};
