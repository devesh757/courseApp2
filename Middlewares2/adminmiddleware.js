const jwt = require("jsonwebtoken");
const {JWT_ADMIN_PASSWORD} = require("../config2");

 function adminmiddleware(req,res,next){
    const token = req.headers.token;
    const decodedvalue = jwt.verify(token,JWT_ADMIN_PASSWORD);

    if(decodedvalue){
        req.userId = decodedvalue.id;
        next();
    }else{
        res.status(403).json({
            message:"credentials are incorrect "
        })
    }
}

module.exports = {
    adminmiddleware:adminmiddleware
}