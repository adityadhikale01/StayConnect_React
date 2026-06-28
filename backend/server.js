import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";


import listingRoutes from "./features/listings/listingRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";
import morgan from "morgan";

import User from "./features/user/users.js";
const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(morgan("dev"));

app.use("/listings", listingRoutes);


app.post("/users/register", async(req,res)=>{
  
  const {name,email,password}=req.body;
  const existingUser=await User.findOne({email});
  if(existingUser){
    return res.status(400).json({
      success:false,
      message:"User already exists"
    });
  }
  const hashedPassword=await bcrypt.hash(password,10);
  const newUser=new User({
    name,
    email,
    password:hashedPassword
  });
  await newUser.save();

  res.status(201).json({success:true,
    message:"User Registered Successfully",
    user:{email:req.body.email,
      name:req.body.name}
    });

} );

app.post("/login",async(req,res)=>{
  const {email,password}=req.body;
  const user=await User.findOne({email});
  if(!user){
    return res.status(400).json({
      success:false,
      message:"User does not exist"
    });
  }
  const isMatch=await bcrypt.compare(password,user.password);
  if(!isMatch){
    return res.status(400).json({
      success:false,
      message:"Incorrect Password"
    });
  }
  const jwt = require("jsonwebtoken");

const token = jwt.sign(
  { id: user._id },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);
  
  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
});

app.get(
  "/profile",
  authMiddleware,
  async (req, res) => {

    const user = await User.findById(
      req.user.id
    );

    res.json(user);
  }
);




mongoose.connect(
  process.env.MONGO_URI
);

app.listen(3000, () => {
  console.log(
    "Server Running on port 3000"
  );
});   