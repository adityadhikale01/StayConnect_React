import "dotenv/config";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { v2 as cloudinary } from "cloudinary";

const requiredCloudinaryVars = [
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
];
const missingCloudinaryVars = requiredCloudinaryVars.filter(
  (key) => !process.env[key]
);
if (missingCloudinaryVars.length > 0) {
  console.warn(
    `Cloudinary config warning: missing ${missingCloudinaryVars.join(", ")}`
  );
}

// cloudinary object is needed while deleting or cleaning up listing images
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// CloudinaryStorage stores uploaded listing images in Cloudinary
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "StayConnect",
    allowedFormats: ["jpg", "jpeg", "png", "webp"],
  },
});

export async function deleteCloudinaryImage(publicId) {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error("Cloudinary image cleanup failed:", err?.message || err);
  }
}

export { cloudinary, storage };
