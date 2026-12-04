import express from "express";
import {
  getAllListings,
  createListing,
  getListings,
  updateListing,
  deleteListing,
} from "./listingController.js";
import authMiddleware from "../../middleware/authMiddleware.js";
import { WrapAsync } from "../../utils/WrapAsync.js";
import { isListingOwner } from "./isListingOwner.js";
import { validateListing } from "./validateListing.js";

import multer from "multer";
import { storage } from "../../config/cloudinary.config.js";

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max upload size
  },
});

const router = express.Router();

router.get("/", WrapAsync(getAllListings));
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  WrapAsync(validateListing),
  WrapAsync(createListing)
);
router.get("/:id", WrapAsync(getListings));

router.put(
  "/:id",
  authMiddleware,
  WrapAsync(isListingOwner),
  upload.single("image"),
  WrapAsync(validateListing),
  WrapAsync(updateListing)
);
router.delete(
  "/:id",
  authMiddleware,
  WrapAsync(isListingOwner),
  WrapAsync(deleteListing)
);

export default router;
