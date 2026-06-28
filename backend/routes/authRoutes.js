const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../features/user/users.js");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
     const { name, email, password } = req.body;
    const existingUser =await User.findOne({ email });
  
      if (existingUser) {
        return res.status(400).json({
        message: "User already exists",
     });
     if(!existingUser){
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });
        await newUser.save();
        return res.status(201).json({
            message: "User registered successfully",
        });
     }
}
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    }); 
}
});


module.exports=router;