const Buku = require('../models/Buku');

// GET semua buku
const getAllBuku = async (req, res) => {
  try {
    const buku = await Buku.find();
    res.status(200).json({
      message: 'Berhasil mengambil semua data buku',
      data: buku,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET buku berdasarkan ID
const getBukuById = async (req, res) => {
  try {
    const buku = await Buku.findById(req.params.id);
    if (!buku) {
      return res.status(404).json({ message: 'Buku tidak ditemukan' });
    }
    res.status(200).json({
      message: 'Berhasil mengambil data buku',
      data: buku,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST tambah buku baru
const createBuku = async (req, res) => {
  try {
    const { judul, author, tahun_terbit, stok } = req.body;
    const bukuBaru = new Buku({ judul, author, tahun_terbit, stok });
    await bukuBaru.save();
    res.status(201).json({
      message: 'Buku berhasil ditambahkan',
      data: bukuBaru,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT edit data buku
const updateBuku = async (req, res) => {
  try {
    const buku = await Buku.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!buku) {
      return res.status(404).json({ message: 'Buku tidak ditemukan' });
    }
    res.status(200).json({
      message: 'Data buku berhasil diperbarui',
      data: buku,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE hapus buku
const deleteBuku = async (req, res) => {
  try {
    const buku = await Buku.findByIdAndDelete(req.params.id);
    if (!buku) {
      return res.status(404).json({ message: 'Buku tidak ditemukan' });
    }
    res.status(200).json({ message: 'Buku berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllBuku, getBukuById, createBuku, updateBuku, deleteBuku };