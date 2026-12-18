
const mongoose = require("mongoose");

const artworkSchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: true,
        },
        imagePublicId: {
            type: String,
            default: null,
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },
        category: {
            type: String,
            required: true,
            trim: true,
        },
        year: {
            type: Number,
            required: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Artwork", artworkSchema);
