import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import streamifier from "streamifier";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Ensure environment variables are loaded
dotenv.config();

// Configure Cloudinary with environment variables
const isCloudinaryConfigured = process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_KEY !== "your_api_key";

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

/**
 * Upload a file buffer to Cloudinary or falls back to local storage
 * @param {Buffer} fileBuffer - The file buffer to upload
 * @param {String} fileName - Original file name for reference
 * @param {String} folder - Optional folder path in Cloudinary
 * @returns {Promise<Object>} - Cloudinary upload result
 */
export const uploadFile = (fileBuffer, fileName, folder = "resumes") => {
  return new Promise((resolve, reject) => {
    // If Cloudinary isn't configured, fallback to local saving
    if (!isCloudinaryConfigured) {
      try {
        const __filename = fileURLToPath(import.meta.url);
        const __dirname = path.dirname(__filename);
        const uploadDir = path.join(__dirname, '..', '..', 'frontend', 'public', 'uploads');
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }

        const uniqueName = `${Date.now()}-${fileName.split(' ').join('_')}`;
        const filePath = path.join(uploadDir, uniqueName);
        fs.writeFileSync(filePath, fileBuffer);
        
        console.log("Cloudinary not configured using local fallback");
        return resolve({
          secure_url: `/uploads/${uniqueName}`,
          public_id: `local-${uniqueName}`,
        });
      } catch (err) {
        return reject(err);
      }
    }

    // Create upload stream
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "auto",
        public_id: `${Date.now()}-${fileName.split(".")[0]}`, // Unique name
        use_filename: true,
        unique_filename: true,
        overwrite: true,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    // Convert buffer to stream and pipe to uploadStream
    streamifier.createReadStream(fileBuffer).pipe(uploadStream);
  });
};

/**
 * Delete a file from Cloudinary or local file system
 * @param {String} publicId - Cloudinary public_id of the file
 * @returns {Promise<Object>} - Deletion result
 */
export const deleteFile = async (publicId) => {
  try {
    if (publicId.startsWith('local-')) {
      const __filename = fileURLToPath(import.meta.url);
      const __dirname = path.dirname(__filename);
      const filename = publicId.replace('local-', '');
      const filePath = path.join(__dirname, '..', '..', 'frontend', 'public', 'uploads', filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      return { result: "ok" };
    }

    if (!isCloudinaryConfigured) return { result: "ok" };
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error("Error deleting file:", error);
    throw error;
  }
};

export { cloudinary };
