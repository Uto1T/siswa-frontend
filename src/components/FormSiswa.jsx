import { useState } from 'react';
import axios from 'axios';

function FormSiswa({ onDataAdded, editData, onCancelEdit, onNotify }) {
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
        onCancelEdit();
      } else {
        await axios.post('http://localhost:5000/siswa', formData);
        onNotify('success', 'Data siswa berhasil ditambahkan!');
      }
      setFormData({ kode_siswa: '', nama_siswa: '', alamat_siswa: '', tgl_lahir: '', jurusan: '' });
      onDataAdded();
    } catch (error) {
      onNotify('error', 'Gagal menyimpan data: ' + (error.response?.data?.message || error.message));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h3>{editData ? `Edit Data Siswa (${editData.kode_siswa})` : 'Tambah Data Siswa'}</h3>
      <form onSubmit={handleSubmit} className="form-group">
        <input
          type="text"
          name="kode_siswa"
          placeholder="Kode Siswa (Contoh: S001)"
          value={formData.kode_siswa}
          onChange={handleChange}
          disabled={!!editData}
          required
        />
        <input
          type="text"
          name="nama_siswa"
          placeholder="Nama Lengkap Siswa"
          value={formData.nama_siswa}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="alamat_siswa"
          placeholder="Alamat Siswa"
          value={formData.alamat_siswa}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="tgl_lahir"
          value={formData.tgl_lahir}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="jurusan"
          placeholder="Jurusan"
          value={formData.jurusan}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting
            ? 'Menyimpan...'
            : editData
            ? 'Update Siswa'
            : 'Simpan Siswa'}
        </button>

        {editData && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="btn-secondary"
            disabled={submitting}
          >
            Batal Edit
          </button>
        )}
      </form>
    </div>
  );
}

export default FormSiswa;