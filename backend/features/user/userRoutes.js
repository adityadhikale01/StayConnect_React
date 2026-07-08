import express from 'express';
import bcrypt from 'bcryptjs';
import User from "./users.js";
import jwt from "jsonwebtoken";
import authMiddleware from "../../middleware/authMiddleware.js";

import  {WrapAsync}  from "../../utils/WrapAsync.js";
import { loginUser,refreshAccessToken } from "./userController.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log(req.body);
    const existingUser =await User.findOne({ email });
    console.log("in register royte");
    if (existingUser) {
        return res.status(400).json({
        message: "User already exists with that email",
     });
    }
     if(!existingUser){
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("createing user");
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });
        console.log("saveing user:",newUser); 
        await newUser.save();
        console.log("user save");
        return res.status(201).json({
            message: "User registered successfully",
        });
     
      }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    }); 
}
});

router.post("/login",WrapAsync(loginUser));

router.post("/refresh",WrapAsync( refreshAccessToken));


router.get(
  "/profile",
  authMiddleware,
  async (req, res) => {

    const user = await User.findById(
      req.user.id
    );

    res.json(user);
  }
);



export default router;