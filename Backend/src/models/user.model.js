const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: [true, "Username must be unique"]
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: [true, "Email must be unique"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        select: false // this mean ab byDefault ab jab bhi user ka data read ho ga , to password kabi bhi read nai ho ga

    }
})


const userModel = mongoose.model("users", userSchema )
module.exports = userModel; 

// Task
// userSchema.pre("save", function(next) {})
// userSchema.post("save", function(next) {})