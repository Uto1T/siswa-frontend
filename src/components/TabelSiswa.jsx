import axios from 'axios';

function TabelSiswa({ dataSiswa, loading, onDataDeleted, onAddClick, onEdit, onNotify }) {
  const handleDelete = async (kode_siswa) => {
    if (!window.confirm(`Yakin ingin menghapus siswa dengan Kode Siswa ${kode_siswa}?`)) return;

    try {
      await axios.delete(`http://localhost:5000/siswa/${kode_siswa}`);
      onNotify('success', `Data siswa dengan kode siswa ${kode_siswa} berhasil dihapus!`);
      onDataDeleted();
    } catch (error) {
      onNotify('error', 'Gagal menghapus data: ' + (error.response?.data?.message || error.message));
    }
  };

  const formatTanggal = (tgl) => {
    if (!tgl) return '-';
    return String(tgl).slice(0, 10);
  };

  return (
    <div className="card">
      <div className="table-header">
        <h3>Daftar Siswa</h3>
        <button onClick={onAddClick} className="btn-primary btn-add">
          + Tambah Siswa
        </button>
      </div>

      {loading ? (
        <p className="loading-text">Memuat data Siswa...</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Kode Siswa</th>
                <th>Nama Siswa</th>
                <th>Alamat Siswa</th>
                <th>Tanggal Lahir</th>
                <th>Jurusan</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataSiswa.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: '#64748b' }}>
                    Belum ada data siswa.
                  </td>
                </tr>
              ) : (
                dataSiswa.map((mhs) => (
                  <tr key={mhs.kode_siswa}>
                    <td>{mhs.kode_siswa}</td>
                    <td>{mhs.nama_siswa}</td>
                    <td>{mhs.alamat_siswa}</td>
                    <td>{formatTanggal(mhs.tgl_lahir)}</td>
                    <td>{mhs.jurusan}</td>
                    <td>
                      <div className="action-buttons">
                        <button onClick={() => onEdit(mhs)} className="btn-warning">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(mhs.kode_siswa)} className="btn-danger">
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TabelSiswa;