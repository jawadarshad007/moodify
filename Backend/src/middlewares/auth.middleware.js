const jwt = require("jsonwebtoken");
const blacklistModel = require("../models/blacklist.model");
const redis = require("../config/cache")



async function authUser(req, res, next){

    const token = req.cookies.token;
 
    if(!token){
        return res.status(401).json({
            message: "Token not provided"
        })
    }

    //  const isTokenBlackListed = await blacklistModel.findOne({
    //     token
    // })

    const isTokenBlackListed = await redis.get(token)
    
    if (isTokenBlackListed){
        return res.status(401).json({
            message:"Invalid token(blacklisted)"
        })
    }


    // check token is correct and not expired, if evrything goes well it gives token innfo in decoded, and if token is incorrect and expired it throws error 
   try {
     const decoded =  jwt.verify(
        token,
        process.env.JWT_SECRET
    )

    req.user = decoded;
    next()
   } 
   catch (error) {
        return res.status(401).json({
            message: "Invalid Token"
        })
   }
    
}

module.exports = {authUser}