// App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './projects';
import About from './pages/About';
import Contact from './contact';
import './App.css';

function App() {
  return (
    <Router>
      <nav style={{ padding: '20px', display: 'flex', gap: '20px', background: '#222', color: 'white' }}>
        <Link to="/" style={{ color: 'white' }}>Accueil</Link>
        <Link to="/projets" style={{ color: 'white' }}>Projets</Link>
        <Link to="/a-propos" style={{ color: 'white' }}>À Propos</Link>
        <Link to="/contact" style={{ color: 'white' }}>Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projets" element={<Projects />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;