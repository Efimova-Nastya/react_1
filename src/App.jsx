import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ExpositionPage from './pages/ExpositionPage';
import EventsPage from './pages/EventsPage';
import MediaPage from './pages/MediaPage';
import HistoryPage from './pages/HistoryPage';
import TicketsPage from './pages/TicketsPage';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/exposition" element={<ExpositionPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/media" element={<MediaPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/tickets" element={<TicketsPage />} />
      </Routes>
    </Router>
  );
}

export default App;