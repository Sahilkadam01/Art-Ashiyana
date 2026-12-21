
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
            trim: true,
            default: "",
        },
        category: {
            type: String,
            trim: true,
            default: "",
        },
        year: {
            type: Number,
            default: null,
        },
        description: {
            type: String,
            trim: true,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Artwork", artworkSchema);
