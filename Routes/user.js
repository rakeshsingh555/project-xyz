const express = require("express");
const router = express.Router({ mergeParams: true });
const User = require("../model/user.js");
const asyncWrap = require("../Utils/asyncWrap.js");
const passport =  require("passport");
const {saveRedirectUrl} = require("../middleware.js");
const userControllers = require("../controllers/user.js");

router.route("/signup")
.get(userControllers.renderSignupForm)
.post( asyncWrap(userControllers.signup));

router.route("/login")
.get( userControllers.renderLoginForm)
.post( saveRedirectUrl,passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}), userControllers.login);

router.get("/logout",userControllers.logout);

module.exports = router;