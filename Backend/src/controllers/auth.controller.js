const userModel = require("../models/user.model")




async function registerUser(req, res) {

    const {username, email, password} = req.body


    const isUserAlreadyExist = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })
    
    if(isUserAlreadyExist){
        
    }
}


module.exports = {registerUser}