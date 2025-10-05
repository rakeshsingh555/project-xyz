const express = require("express");
const router = express.Router();
const asyncWrap = require("../Utils/asyncWrap.js");
const ExpressError = require("../Utils/ExpressError.js");
const Listing = require("../model/listing.js");
const { isLoggedIn ,isOwner,validateListing} = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer');
const {storage}= require("../cloudConfig.js");
const upload = multer({ storage });

router
.route("/")
.get(asyncWrap(listingController.index))
.post(isLoggedIn,upload.single('listing[image]'),validateListing,asyncWrap(listingController.createListing))


// New route
router.get("/new",isLoggedIn,(listingController.renderNewForm));

router
.route("/:id")
.get(asyncWrap(listingController.showListing))
.put(isLoggedIn,isOwner,upload.single('listing[image]'),validateListing,asyncWrap(listingController.updateListing))
.delete(isLoggedIn,isOwner,asyncWrap(listingController.deleteListing));

// Edit Route
router.get("/:id/edit",isLoggedIn,isOwner,asyncWrap(listingController.renderEditListing));

module.exports = router;

