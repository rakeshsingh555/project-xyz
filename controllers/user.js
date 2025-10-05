const User = require("../model/user" );

module.exports.renderSignupForm = (req,res)=>{
    res.render("User/user.ejs")
};
module.exports.signup =async(req,res)=>{
    try{
       let{username,email,password}=req.body;
       const newUser = new User({email,username});
       let registerUser = await User.register(newUser,password);
       console.log(registerUser);
       req.login(registerUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","welcome to WanderLust");
        res.redirect("/listings");
       });
    } catch(err){
        req.flash("error",err.message);
        res.redirect("/signup");
    }
    
};
module.exports.renderLoginForm = (req,res)=>{
    res.render("User/login.ejs");
};
module.exports.login = async(req,res)=>{
    req.flash("success","Welcome to WanderLust! You Are Login");
     res.redirect( res .locals.redirectUrl || "/listings");
};

module.exports.logout = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you are logged out!");
        res.redirect("/listings");
    });
};