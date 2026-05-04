const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const {
  getProducts,
  addProduct
} = require('../controllers/productsController');

const uploadsDir =
  process.env.RAILWAY_VOLUME_MOUNT_PATH || path.join(__dirname, '..', 'storage', 'uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedExt = /jpeg|jpg|png|webp|jfif|avif/;
  const allowedMime = /jpeg|jpg|png|webp|avif/;

  const isValidExt = allowedExt.test(path.extname(file.originalname).toLowerCase());
  const isValidMime = allowedMime.test(file.mimetype.toLowerCase());

  if (isValidExt && isValidMime) {
    cb(null, true);
  } else {
    cb(new Error('Only jpg, jpeg, png, webp, jfif, and avif files are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter
});

router.get('/', getProducts);
router.post('/', upload.single('image'), addProduct);

module.exports = router;