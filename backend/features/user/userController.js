import User from "./users.js";
import bcrypt from "bcryptjs";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../../utils/tokenUtils.js";

export async function loginUser(req, res) {
  

        const { email, password } = req.body;

        // validation

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        // find user

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // compare password

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // generate tokens

        const accessToken = generateAccessToken(user);

        const refreshToken = generateRefreshToken(user);

        // cookie

        res.cookie("refreshToken", refreshToken, {

        });

        // response

        return res.status(200).json({

            accessToken,

            user: {

                _id: user._id,

                name: user.name,

                email: user.email,

                role: user.role

            },
            message: "Login successful",
            success: true

        });

}

export async function refreshAccessToken(req, res) {
  console.log("reached here");
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        message: "Refresh token missing",
      });
    }

    const decoded = verifyRefreshToken(refreshToken);

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    const accessToken = generateAccessToken(user);

    return res.status(200).json({
      accessToken,
    });


}