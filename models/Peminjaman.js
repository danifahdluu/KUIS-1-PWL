const mongoose = require('mongoose');

const peminjamanSchema = new mongoose.Schema(
  {
    // Referensi ke _id dari collection Buku
    id_buku: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Buku',
      required: true,
    },
    nama_peminjam: {
      type: String,
      required: true,
    },
    tanggal_pinjam: {
      type: Date,
      required: true,
    },
    is_return: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Peminjaman', peminjamanSchema);