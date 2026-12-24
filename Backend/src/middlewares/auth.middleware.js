const jwt = require("jsonwebtoken");




 function authUser(req, res, next){

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Token not provided"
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