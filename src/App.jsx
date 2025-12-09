import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import HomePage from './pages/HomePage/HomePage';
import DetailPage from './pages/DetailPage/DetailPage';
import ScrollTopTop from './components/ScrollTotop/ScrollTotop';
import ContactPage from './pages/Contact/ContactPage';
import 'leaflet/dist/leaflet.css';

function App() {


  return (
    <>
      <Router>
        <ScrollTopTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:slug" element={<DetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </Router>
    </>
  )
}

export default App
