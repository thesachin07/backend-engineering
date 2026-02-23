const express = require('express');
const authRouter = express.Router();
const userSchema = require('../models/user.model');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

authRouter.post("/register"), async (req, res) => {
    const {name, email, password} = req.body;
   
    const isUserExist = await userSchema.findOne({email});
    if (isUserExist) {
        return res.status(400).json({message: "Email already exists"});
    }

const user = await userSchema.create({
    name,
    email,
    password: crypto.createHash("sha256").update(password).digest("hex")
})

const token = jwt.sign({
    id:user._id
} , process.env.JWT_SECRET, {expiresIn: "1hr"} )

res.cookie("token", token)

res.status(201).json({
    message: "User registered successfully",
    token
})

}


module.exports = authRouter;