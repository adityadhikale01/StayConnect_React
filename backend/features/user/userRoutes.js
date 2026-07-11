import express from 'express';
import User from "./users.js";
import jwt from "jsonwebtoken";
import authMiddleware from "../../middleware/authMiddleware.js";
import validateUser from "./validateUser.js";
import  {WrapAsync}  from "../../utils/WrapAsync.js";
import { loginUser,refreshAccessToken,registerUser,logoutUser,getProfile } from "./userController.js";

const router = express.Router();

router.post("/register",validateUser,WrapAsync( registerUser));

router.post("/login",WrapAsync(loginUser));
router.post("/logout",logoutUser);
router.post("/refresh",WrapAsync( refreshAccessToken));


router.get(
  "/profile",
  authMiddleware,
  WrapAsync(getProfile)
);



export default router;