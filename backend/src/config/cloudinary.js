const cloudinary = require("cloudinary").v2;

const isConfigured =
  Boolean(process.env.CLOUDINARY_CLOUD_NAME) &&
  Boolean(process.env.CLOUDINARY_API_KEY) &&
  Boolean(process.env.CLOUDINARY_API_SECRET) &&
  !process.env.CLOUDINARY_CLOUD_NAME.startsWith("your_");

if (isConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

/**
 * Uploads an in-memory Multer file buffer to Cloudinary.
 * Falls back to a base64 data URI in development if Cloudinary is not yet configured.
 */
async function uploadImageBuffer(file, folder = "shopswift") {
  if (!file || !file.buffer) return { url: "", publicId: "" };

  if (!isConfigured) {
    const base64 = file.buffer.toString("base64");
    return {
      url: `data:${file.mimetype};base64,${base64}`,
      publicId: "",
    };
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error) return reject(error);
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(file.buffer);
  });
}

async function deleteCloudinaryAsset(publicId) {
  if (!isConfigured || !publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.warn("Cloudinary delete warning:", err.message);
  }
}

module.exports = { uploadImageBuffer, deleteCloudinaryAsset };
