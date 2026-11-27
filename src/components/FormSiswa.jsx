import { useState } from 'react';
import axios from 'axios';

function FormSiswa({ onDataAdded, editData, onClose, onNotify }) {
  const [formData, setFormData] = useState({
    kode_siswa: editData?.kode_siswa || '',
    nama_siswa: editData?.nama_siswa || '',
    alamat_siswa: editData?.alamat_siswa || '',
    tgl_lahir: editData?.tgl_lahir ? String(editData.tgl_lahir).slice(0, 10) : '',
    jurusan: editData?.jurusan || ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editData) {
        await axios.put(`http://localhost:5000/siswa/${formData.kode_siswa}`, formData);
        onNotify('success', 'Data siswa berhasil diperbarui!');
      } else {
        await axios.post('http://localhost:5000/siswa', formData);
        onNotify('success', 'Data siswa berhasil ditambahkan!');
      }
      onDataAdded();
      onClose(); // Otomatis menutup modal setelah berhasil simpan/update
    } catch (error) {
      onNotify('error', 'Gagal menyimpan data: ' + (error.response?.data?.message || error.message));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card modal-card">
      <div className="modal-header">
        <h3>{editData ? `Edit Data Siswa (${editData.kode_siswa})` : 'Tambah Data Siswa'}</h3>
        <button type="button" onClick={onClose} className="btn-close" title="Tutup">
          &times;
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form-group">
        <div className="input-field">
          <label>Kode Siswa</label>
          <input
            type="text"
            name="kode_siswa"
            placeholder="Contoh: S001"
            value={formData.kode_siswa}
            onChange={handleChange}
            disabled={!!editData}
            required
          />
        </div>

        <div className="input-field">
          <label>Nama Lengkap</label>
          <input
            type="text"
            name="nama_siswa"
            placeholder="Masukkan nama siswa"
            value={formData.nama_siswa}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-field">
          <label>Alamat</label>
          <input
            type="text"
            name="alamat_siswa"
            placeholder="Masukkan alamat lengkap"
            value={formData.alamat_siswa}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-field">
          <label>Tanggal Lahir</label>
          <input
            type="date"
            name="tgl_lahir"
            value={formData.tgl_lahir}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-field">
          <label>Jurusan</label>
          <input
            type="text"
            name="jurusan"
            placeholder="Contoh: Teknik Informatika"
            value={formData.jurusan}
            onChange={handleChange}
            required
          />
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn-secondary" disabled={submitting}>
            Batal
          </button>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting
              ? 'Menyimpan...'
              : editData
              ? 'Update Siswa'
              : 'Simpan Siswa'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormSiswa;