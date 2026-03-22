const Router = require("express");
const jwt = require("jsonwebtoken");
const {CourseModel,PurchaseModel} = require("../Db");
const courseRouter = Router();

courseRouter.post("/purchase",async function(req,res){
    const userId = req.userId;
    const CourseId = req.body.CourseId;

    const purchase = await PurchaseModel.create({
        userId,
        CourseId

    })
    res.json({
     message:"course succcessfully bought"
    })
});

courseRouter.get("/preview",async function(req,res){
    const userId = req.userId;

    const courses = await CourseModel.find({});
    res.json({
message:"total courses",
courses
    })
});
module.exports = {
    courseRouter:courseRouter
}