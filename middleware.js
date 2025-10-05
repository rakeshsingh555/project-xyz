const Listing = require("./model/listing.js");
const Review = require("./model/review.js");
const ExpressError = require("./Utils/ExpressError.js");
const {listingSchema,reviewSchema} = require("./schema.js");
const { model } = require("mongoose");

module.exports.isLoggedIn = (req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","you must be logged in to create listings!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req,res,next)=>{
     if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
     }
     next();
};

module.exports.isOwner = async(req,res,next)=>{
    let {id}= req.params;
    let listing =await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error","You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

//validate Schema 

module.exports.validateListing = (req,res,next)=>{
   let result = listingSchema.validate(req.body);
   if(result.error){
       const msg = result.error.details.map(el => el.message).join(", ");
       return next(new ExpressError(400, msg));
   }else{
    next();
   }
 };

 // validateReviews
 module.exports.validateReview = (req,res,next)=>{
   let result = reviewSchema.validate(req.body);
   if(result.error){
    throw new ExpressError(400,result.error);
   }else{
    next();
   }
 };

// Review Author  

module.exports.isReviewAuthor = async(req,res,next)=>{
    let {id,reviewId}= req.params;
    let review =await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error","You are not the author of this Review");
        return res.redirect(`/listings/${id}`);
    }
    next();
};