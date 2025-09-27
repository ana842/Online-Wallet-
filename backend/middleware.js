const JWT_SECRET = require("./config");
const jwt = require('jsonwebtoken');

const authMiddleware = (req,res,next)=>{
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(403).json({message: "Unauthorized"});
    }
    // const token = authHeader.split(' ',[1]);
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token,JWT_SECRET);
        if (decoded.userID) {    
            req.userID = decoded.userID;
            next();   
        }else{
            return res.status(403).json({message: "Invalid token"});    
        }
    } catch (error) {
        console.error("Disturbance in the force ", error);
        return res.status(403).json({message: "Invalid token caught in try/catch block"});
    }
};

module.exports = {
    authMiddleware
}