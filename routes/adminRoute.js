
const express = require("express");
const router = express.Router();

const adminController = require("../controller/adminController");
<<<<<<< HEAD

=======
>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b
const isAdmin = require("../middleware/auth");
const upload = require("../middleware/upload");

// Admin login page
router.get("/login", adminController.getLogin);

// Admin login submission
router.post("/login", adminController.postLogin);

// Admin dashboard
router.get(
    "/dashboard",
    isAdmin,
    adminController.getDashboard
);

// Admin artwork upload page
router.get(
    "/upload",
    isAdmin,
    adminController.getUploadPage
);

// Submit new artwork
router.post(
    "/artwork/add",
    isAdmin,
    upload.single("image"),
    adminController.addArtwork
);

<<<<<<< HEAD
=======
// Edit artwork page
router.get(
    "/artwork/edit/:id",
    isAdmin,
    adminController.getEditPage
);

// Submit artwork updates
router.post(
    "/artwork/edit/:id",
    isAdmin,
    upload.single("image"),
    adminController.editArtwork
);

>>>>>>> 3e8ef74425c4d387142bf97095d1f82c5280214b
// Delete artwork
router.post(
    "/artwork/delete/:id",
    isAdmin,
    adminController.deleteArtwork
);

// Admin logout
router.post(
    "/logout",
    isAdmin,
    adminController.logout
);

module.exports = router;
