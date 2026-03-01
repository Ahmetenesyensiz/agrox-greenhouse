const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  detectDisease,
  getDetectionHistory,
  getDetectionsByGreenhouse
} = require('../controllers/diseaseController');
const authMiddleware = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'disease-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Sadece resim dosyaları yüklenebilir (jpeg, jpg, png)'));
    }
  }
});

router.use(authMiddleware);

router.post('/detect', upload.single('image'), detectDisease);
router.get('/history', getDetectionHistory);
router.get('/greenhouse/:id', getDetectionsByGreenhouse);

module.exports = router;
