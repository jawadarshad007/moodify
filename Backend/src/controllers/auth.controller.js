const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const blacklistModel = require("../models/blacklist.model")
const redis = require("../config/cache")


async function registerUser(req, res) {

    const {username, email, password} = req.body


    const isUserAlreadyExist = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })  
    
    if (isUserAlreadyExist) {
    return res.status(409).json({
        message: "User already exists"
    });
    }


    const hash = await bcrypt.hash(password, 10)
    const user = await userModel.create({
        username,
        email,
        password: hash,
    })

    const token = jwt.sign({
        id: user._id,
        username: user.username 
    }, 
    process.env.JWT_SECRET,
    {
        expiresIn: "3d"
    }
    )

    res.cookie("token", token)

    
    return res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}



async function loginUser(req, res){
    const {username, email, password} = req.body;

    const user = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    }).select("+password") // mean password ko bhi read krna ha

    if(!user){
        return res.status(401).json({
            message: "Invalid credentials"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

      if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }

    const token = jwt.sign({
        id: user._id,
        username: user.username 
    }, 
    process.env.JWT_SECRET,
    {
        expiresIn: "3d"
    }
    )

    res.cookie("token", token)


    return res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}    





async function getMe(req, res){

    const userId = req.user.id

    const user = await userModel.findById(userId)

    return res.status(200).json({
        message: "User fetched successfully",
        user
    })
}



async function logoutUser(req, res){

    const token = req.cookies.token

    res.clearCookie("token") // remove the token from the client side
    // ab hme is remove token ko blacklist krna parhe ga, abi ka lia hm mongodb ka use kr rahn hn, pahle iska model create krn gyn, than is token ko is ma create kr dhn gyn

    

    // await blacklistModel.create({
    //     token
    // })


    // Redis store data in key-value pair.
    // here token is key and Date.now() is value
    await redis.set(token, Date.now().toString())



    res.status(201).json({
        message: "Logout successfully"
    })


}




module.exports = {
    registerUser,
    loginUser,
    getMe,
    logoutUser

}