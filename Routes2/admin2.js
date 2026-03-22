const bcrypt = require("bcrypt");
const Router = require("express");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const {adminmiddleware} = require("../Middlewares2/adminmiddleware");
const {AdminModel,CourseModel } = require("../Db");
const{JWT_ADMIN_PASSWORD} = require("../config2");
const adminRouter = Router();

adminRouter.post("/signup",async function(req,res){
    const requiredbody = z.object({
        email:z.string().min(5).max(20).email(),
        password:z.string().min(5).max(20),
        firstname:z.string().min(5).max(10),
        lastname:z.string().min(5).max(10)
    })

   const parseddatawithsuccess = requiredbody.safeParse(req.body);


   if(!parseddatawithsuccess.success){
    res.json({
        message:"Incorrect format",
        error:parseddatawithsuccess.error
    })
   }
    const email = req.body.email; 
    const password = req.body.password;
    const firstname = req.body.firstname;
    const lastname = req.body.lastname;

    let errorthrown = false;
    try{
const hashedpassword = await bcrypt.hash(password,5);

    await AdminModel.create({
        email:email,
        password:hashedpassword,
        firstname:firstname,
        lastname:lastname
    })
}catch(e){
    res.json({
        message:"username was already found in database"
    })
    errorthrown = true;
}
if(!errorthrown){
    res.json({
       message:"you are successfully signedup"
    })
 }
});

adminRouter.post("/signin",async function(req,res){
const email = req.body.email;
const password = req.body.password;

const response = await AdminModel.findOne({
    email:email
});
if(!response){
    res.status(403).json({
        message:"username is not found in database"
    })
}

const passwordmatch = await bcrypt.compare(password,response.password);
if(passwordmatch){
    const token = jwt.sign({
        id:passwordmatch._id
    },JWT_ADMIN_PASSWORD)
    res.json({
      token: token 
    })
}
else{
    res.status(403).json({
        message:"username and password are incorrect"
})
}
})
adminRouter.post("/courses",adminmiddleware,async function(req,res){
    const adminId = req.userId;
const {title,description,price,imageUrl} = req.body;

const course = await CourseModel.create({
title:title,
description:description,
price:price,
imageUrl:imageUrl,
CreatorId : adminId
})
    res.json({
    message:"course are created",
    CourseId:course._id,
    CreatorId:adminId
    })
})

adminRouter.put("/courses",adminmiddleware, async function(req,res){
    const adminId = req.userId;
    
const{title,description,price,imageUrl,CourseId} = req.body;
    const course = await CourseModel.updateOne({
        _id:CourseId,
        CreatorId:adminId
        
    },{
        title:title,
        description:description,
        price:price,
        imageUrl:imageUrl
    })
    res.json({
    message:"course are updated",
    CourseId:course._id
    })
});

adminRouter.get("/",adminmiddleware, async function(req,res){
    const adminId = req.userId;

     const course = await CourseModel.findOne({});
      CreatorId : adminId
    res.json({
    message:"these are the courses",
    course
    })
});

module.exports = {
    adminRouter:adminRouter
}