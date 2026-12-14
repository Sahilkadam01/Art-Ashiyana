
const mongoose = require("mongoose");

const artworkSchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Artwork", artworkSchema);
