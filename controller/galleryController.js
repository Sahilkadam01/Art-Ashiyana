const Artwork = require("../models/Artwork");

const getHomePage = async (req, res) => {
    try {
        const artworks = await Artwork.find()
            .sort({ createdAt: -1 })
            .lean();

        res.render("home", {
            artworks,
        });

    } catch (error) {
        console.error("Gallery error:", error);

        res.status(500).send("Unable to load gallery.");
    }
};

module.exports = {
    getHomePage,
};