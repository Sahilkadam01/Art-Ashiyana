const express = require("express");
const router = express.Router();


const {
    getHomePage,
} = require("../controller/galleryController");

router.get("/", getHomePage);

module.exports = router;