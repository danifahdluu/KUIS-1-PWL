const Peminjaman = require('../models/Peminjaman');
const Buku = require('../models/Buku');

// GET semua data peminjaman
const getAllPeminjaman = async (req, res) => {
  try {
    const peminjaman = await Peminjaman.find().populate('id_buku');
    res.status(200).json({
      message: 'Berhasil mengambil semua data peminjaman',
      data: peminjaman,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET peminjaman berdasarkan ID
const getPeminjamanById = async (req, res) => {
  try {
    const peminjaman = await Peminjaman.findById(req.params.id).populate('id_buku');
    if (!peminjaman) {
      return res.status(404).json({ message: 'Data peminjaman tidak ditemukan' });
    }
    res.status(200).json({
      message: 'Berhasil mengambil data peminjaman',
      data: peminjaman,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST tambah peminjaman baru — stok buku otomatis berkurang
const createPeminjaman = async (req, res) => {
  try {
    const { id_buku, nama_peminjam, tanggal_pinjam } = req.body;

    // Cek apakah buku ada
    const buku = await Buku.findById(id_buku);
    if (!buku) {
      return res.status(404).json({ message: 'Buku tidak ditemukan' });
    }

    // Cek ketersediaan stok
    if (buku.stok <= 0) {
      return res.status(400).json({ message: 'Stok buku habis, tidak bisa dipinjam' });
    }

    // Buat data peminjaman baru
    const peminjamanBaru = new Peminjaman({
      id_buku,
      nama_peminjam,
      tanggal_pinjam,
      is_return: false,
    });
    await peminjamanBaru.save();

    // Kurangi stok buku sebanyak 1
    buku.stok -= 1;
    await buku.save();

    res.status(201).json({
      message: 'Peminjaman berhasil dicatat, stok buku berkurang 1',
      data: peminjamanBaru,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT edit data peminjaman — jika is_return TRUE, stok buku bertambah
const updatePeminjaman = async (req, res) => {
  try {
    const peminjamanLama = await Peminjaman.findById(req.params.id);
    if (!peminjamanLama) {
      return res.status(404).json({ message: 'Data peminjaman tidak ditemukan' });
    }

    const peminjamanBaru = await Peminjaman.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    // Jika is_return berubah dari false menjadi true, tambah stok buku
    if (!peminjamanLama.is_return && peminjamanBaru.is_return === true) {
      const buku = await Buku.findById(peminjamanBaru.id_buku);
      if (buku) {
        buku.stok += 1;
        await buku.save();
      }
    }

    res.status(200).json({
      message: 'Data peminjaman berhasil diperbarui',
      data: peminjamanBaru,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE hapus data peminjaman
const deletePeminjaman = async (req, res) => {
  try {
    const peminjaman = await Peminjaman.findByIdAndDelete(req.params.id);
    if (!peminjaman) {
      return res.status(404).json({ message: 'Data peminjaman tidak ditemukan' });
    }
    res.status(200).json({ message: 'Data peminjaman berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllPeminjaman,
  getPeminjamanById,
  createPeminjaman,
  updatePeminjaman,
  deletePeminjaman,
};