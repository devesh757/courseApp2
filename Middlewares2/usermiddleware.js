const jwt = require("jsonwebtoken");
const{JWT_USER_PASSWORD} = require("../config2");

 function usermiddleware(req,res,next){
    const token = req.headers.token;
    const decodedvalue = jwt.verify(token,JWT_USER_PASSWORD);

    if(decodedvalue){
        req.userId = decodedvalue.id ;
        next();
    }else{
        res.status(403).json({
            message:"credentials are incorrect"
        })
    }
}
module.exports = {
    usermiddleware:usermiddleware
}