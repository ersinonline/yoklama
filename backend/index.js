const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Veritabanı bağlantısı
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB veritabanına başarıyla bağlanıldı.'))
  .catch(err => console.error('Veritabanı bağlantı hatası:', err));

const cors = require('cors');
const attendanceRoutes = require('./routes/attendance');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Merhaba, bu backend sunucusu!');
});

// API Rotaları
app.use('/api/attendance', attendanceRoutes);

app.listen(port, () => {
  console.log(`Sunucu http://localhost:${port} adresinde çalışıyor`);
});
