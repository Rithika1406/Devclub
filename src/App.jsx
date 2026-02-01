import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Contribute from './pages/Contribute';
import About from './pages/About';
import Partners from './pages/Partners';
import Support from './pages/Support';
import { ThemeProvider } from './context/ThemeContext.jsx';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contribute" element={<Contribute />} />
          <Route path="/about" element={<About />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/support" element={<Support />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
