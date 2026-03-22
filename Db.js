const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;

const AdminSchema = new Schema({
    email:{type:String,unique:true},
    password:String,
    firstname:String,
    lastname:String
});

const UserSchema = new Schema({
    email:{type:String,unique:true},
    password:String,
    firstname:String,
    lastname:String
});

const CourseSchema = new Schema({
    title:String,
    description:String,
    price:Number,
    imageUrl:String,
    CreatorId:ObjectId
})

const PurchaseSchema = new Schema({
    CourseId:ObjectId,
    CreatorId:ObjectId
});

const AdminModel = mongoose.model("admin",AdminSchema);
const UserModel = mongoose.model("user",UserSchema);
const CourseModel = mongoose.model("course",CourseSchema);
const PurchaseModel = mongoose.model("purchase",PurchaseSchema);

module.exports = {
    AdminModel,
    UserModel,
    CourseModel,
    PurchaseModel
}