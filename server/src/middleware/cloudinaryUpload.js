import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    const isPdf = file.mimetype === "application/pdf";

    return {
      folder: isPdf ? "portfolio/resumes" : "portfolio/images",
      resource_type: isPdf ? "raw" : "image",
      public_id: `${Date.now()}-${file.originalname.split(".")[0]}`,
    };
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

export function fileUrl(req, fieldName) {
  let file;

  if (req.files?.[fieldName]?.length) {
    file = req.files[fieldName][0];
  } else if (req.file) {
    file = req.file;
  }

  if (!file) return undefined;

  // Cloudinary URL
  return file.path || file.secure_url;
}

export default upload;