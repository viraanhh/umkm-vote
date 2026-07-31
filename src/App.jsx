import { Routes, Route, Link, useLocation } from 'react-router-dom';
import VotePage from './pages/VotePage';
import ResultPage from './pages/ResultPage';
import './App.css';

export default function App() {
  const location = useLocation();
  const isResultPage = location.pathname === '/hasil';

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<VotePage />} />
        <Route path="/hasil" element={<ResultPage />} />
      </Routes>

      {/* Tautan kecil ke halaman rekap, sengaja tidak mencolok
          agar tidak mengganggu tampilan voting untuk pengunjung. */}
      {!isResultPage && (
        <Link to="/hasil" className="app__admin-link">
          Rekap
        </Link>
      )}
    </div>
  );
}
