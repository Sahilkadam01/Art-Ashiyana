
const mongoose = require("mongoose");

const artworkSchema = new mongoose.Schema(
    {
        image: {
            type: String,
<<<<<<< HEAD
            required: true
        }
    },
    { timestamps: true }
=======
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
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b
);

module.exports = mongoose.model("Artwork", artworkSchema);
