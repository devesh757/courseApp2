const bcrypt = require("bcrypt");
const Router = require("express");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const{usermiddleware} = require("../Middlewares2/usermiddleware");
const{JWT_USER_PASSWORD} = require("../config2");
const{UserModel,CourseModel,PurchaseModel} = require("../Db");
const userRouter = Router();

userRouter.post("/signup",async function(req,res){
const requiredbody = z.object({
    email:z.string().min(5).max(20).email(),
    password:z.string().min(5).max(20),
    firstname:z.string().min(5).max(20),
    lastname:z.string().min(5).max(20)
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

    await UserModel.create({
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

userRouter.post("/signin",async function(req,res){
    const email = req.body.email;
    const password = req.body.password;

    const response = await UserModel.findOne({
        email:email
    })
    if(!response){
        res.status(403).json({
            message:"username is not found in database"
        })
    }
    const passwordmatch = await bcrypt.compare(password,response.password);
    if(passwordmatch){
        const token = jwt.sign({
            id:passwordmatch._id
        },JWT_USER_PASSWORD)
    res.json({
      token: token
    })
}else{
    res.status(403).json({
        message:"username and password are incorrect"
    })
}
})

userRouter.get("/purchased",usermiddleware,async function(req,res){
const userId = req.userId;

const purchases = await PurchaseModel.find({
    userId,
});
const purchasescourse = await CourseModel.find({
    _id:{$in:purchases.map(x => x._id)}
})
 res.json({
   purchases,
   purchasescourse
    })
});

module.exports = {
    userRouter:userRouter
}