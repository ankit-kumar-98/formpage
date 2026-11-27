
const express = require("express");
const rout = express.Router();
const User = require("../models/User");


rout.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const Userdata = new User({
            name,
            email, 
            password
        }); 
        await Userdata.save();
        res.status(201).json({
            message: "Signup successful!"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to save data" 
        });
    }
});
module.exports = rout;
