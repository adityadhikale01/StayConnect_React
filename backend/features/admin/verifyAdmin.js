import User from "../user/users.js";

export async function verifyAdmin(req, res, next) {
    console.log("Inside verifyAdmin");
    
    const user=await User.findById(req.user.id);

    if (user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Admin access only.",
        });
    }

    next();
}