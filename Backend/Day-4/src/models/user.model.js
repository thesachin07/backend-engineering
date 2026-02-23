const mongoose = require('mongoose');


const userSchema = new mongoose.Schema("User",{
    name: String,
    email:{type: String, unique: true, message: "Email already exists"},
    password: String
})
const User = mongoose.model("User", userSchema);

module.exports = User;