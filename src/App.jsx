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

      <div className="layout-grid">
        <FormSiswa
          key={editData ? editData.kode_siswa : 'new'}
          onDataAdded={fetchSiswa}
          editData={editData}
          onCancelEdit={() => setEditData(null)}
          onNotify={showNotif}
        />
        <TabelSiswa
          dataSiswa={siswa}
          loading={loading}
          onDataDeleted={fetchSiswa}
          onEdit={(item) => setEditData(item)}
          onNotify={showNotif}
        />
      </div>
    </div>
  );
}

export default App;