const express = require('express');
const router = express.Router();
const multer = require('multer');
const { createWorker } = require('tesseract.js');

// Dosya kaydetme ayarları
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });

// OCR işlemi
router.post('/upload', upload.single('attendanceImage'), async (req, res) => {
  if (!req.file) {
    return res.status(400).send('Lütfen bir dosya yükleyin.');
  }

  try {
    const worker = await createWorker('tur'); // Türkçe dilini kullan
    const ret = await worker.recognize(req.file.path);
    await worker.terminate();

    res.json({ text: ret.data.text });
  } catch (error) {
    console.error('OCR Hatası:', error);
    res.status(500).send('Metin tanıma sırasında bir hata oluştu.');
  }
});

module.exports = router;
