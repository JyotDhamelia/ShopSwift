const multer = require("multer");
const { AppError } = require("../utils/apiResponse");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) {
      return cb(null, true);
    }
    return cb(new AppError("Only image files are allowed.", 400));
  },
});

module.exports = upload;
