const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// File filter (only CSV,XLSX,XLS)
function fileFilter(req, file, cb) {

  const allowedTypes = [".csv", ".xlsx", ".xls"];
  const ext = path.extname(file.originalname);
  if (!allowedTypes.includes(ext)) {
    return cb(new Error("Only CSV,XLSX, and XLS files are allowed"), false);
  }
  cb(null, true);
}

const upload = multer({ storage, fileFilter });
module.exports = upload;
