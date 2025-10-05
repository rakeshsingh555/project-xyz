const express = require("express");
const router = express.Router({ mergeParams: true });
const asyncWrap = require("../Utils/asyncWrap.js");
const ExpressError = require("../Utils/ExpressError.js");
const Review  = require("../model/review.js");
const Listing = require("../model/listing.js");
const {validateReview,isLoggedIn,isReviewAuthor} = require("../middleware.js");
const reviewControllers = require("../controllers/review.js");
//Review
// create review route
 router.post("/",isLoggedIn, validateReview ,asyncWrap(reviewControllers.createReview));

 //Delete  review route
 router.delete("/:reviewId",isLoggedIn,isReviewAuthor,asyncWrap(reviewControllers.deleteReview));

 module.exports = router;