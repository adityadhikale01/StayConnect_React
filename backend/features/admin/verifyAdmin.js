import mongoose from "mongoose";
import User from "../user/users.js";

export async function verifyAdmin(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.user?.id)) {
    return res.status(401).json({
      success: false,
      message: "Invalid user session.",
    });
  }

  const user = await User.findById(req.user.id).select("role").lean();

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "User account no longer exists.",
    });
  }

  if (user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access only.",
    });
  }

  next();
}
