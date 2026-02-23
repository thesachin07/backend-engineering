const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');


app.use(express.json());
app.use(cookieParser());

// 1. Ek test route (check karne ke liye ki server chal raha hai)
// app.get("/", (req, res) => {
//     res.send("Server is running perfectly!");
// });

// 2. Register Route
app.post("/register", (req, res) => {
    console.log(req.body); // Postman se aaya hua data yahan dikhega
    res.status(201).json({
        message: "User registered successfully!"
    });
});

module.exports = app;