import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import FormSiswa from './components/FormSiswa';
import TabelSiswa from './components/TabelSiswa';
import './App.css';

function App() {
  const [siswa, setSiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notif, setNotif] = useState(null);
  const [editData, setEditData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // Mengatur tampil/sembunyi form modal

  const showNotif = useCallback((type, message) => {
    setNotif({ type, message });
    setTimeout(() => setNotif(null), 4000);
  }, []);

  const fetchSiswa = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/siswa');
      setSiswa(response.data);
    } catch (error) {
      showNotif('error', 'Gagal terhubung ke server backend.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [showNotif]);

  useEffect(() => {
    let isMounted = true;

    axios.get('http://localhost:5000/siswa')
      .then((response) => {
        if (isMounted) {
          setSiswa(response.data);
          setLoading(false);
        }
      })
      .catch((error) => {
        if (isMounted) {
          showNotif('error', 'Gagal terhubung ke server backend.');
          setLoading(false);
        }
        console.error(error);
      });

    return () => {
      isMounted = false;
    };
  }, [showNotif]);

  // Membuka modal untuk tambah data baru
  const handleOpenAdd = () => {
    setEditData(null);
    setIsModalOpen(true);
  };

  // Membuka modal untuk edit data
  const handleOpenEdit = (item) => {
    setEditData(item);
    setIsModalOpen(true);
  };

  // Menutup modal
  const handleCloseModal = () => {
    setEditData(null);
    setIsModalOpen(false);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Sistem Manajemen Data Siswa</h1>
      </div>

      {notif && (
        <div className={`alert ${notif.type === 'success' ? 'alert-success' : 'alert-error'}`}>
          {notif.message}
        </div>
      )}

      {/* Tabel Daftar Siswa tampil penuh dan rapi */}
      <TabelSiswa
        dataSiswa={siswa}
        loading={loading}
        onDataDeleted={fetchSiswa}
        onAddClick={handleOpenAdd}
        onEdit={handleOpenEdit}
        onNotify={showNotif}
      />

      {/* Modal Pop-up Form (Hanya muncul saat isModalOpen bernilai true) */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <FormSiswa
              key={editData ? editData.kode_siswa : 'new'}
              onDataAdded={fetchSiswa}
              editData={editData}
              onClose={handleCloseModal}
              onNotify={showNotif}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;