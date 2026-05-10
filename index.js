const crypto = require('crypto');
globalThis.crypto = crypto.webcrypto;

// index.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Inisialisasi konfigurasi dari .env
dotenv.config();

const app = express();

// Middleware agar Express bisa baca JSON dari request body
app.use(express.json());

// Import routes
const bukuRoutes = require('./routes/bukuRoutes');
const peminjamanRoutes = require('./routes/peminjamanRoutes');

// Daftarkan routes dengan prefix URL-nya
app.use('/api/buku', bukuRoutes);
app.use('/api/peminjaman', peminjamanRoutes);

// Koneksi ke MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Koneksi MongoDB berhasil!');
    app.listen(process.env.PORT, () => {
      console.log(`Server berjalan di port${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error('Koneksi MongoDB gagal:', err.message);
  });