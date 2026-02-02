import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Contribute from './pages/Contribute';
import About from './pages/About';
import IntroVideo from './components/ui/IntroVideo';
import Support from './pages/Support';
import { ThemeProvider } from './context/ThemeContext.jsx';

function App() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisited');
    console.log('Intro visibility check - hasVisited:', hasVisited); // Debug log
    if (!hasVisited) {
      setShowIntro(true);
    }
  }, []);

  const handleVideoEnd = () => {
    setShowIntro(false);
    localStorage.setItem('hasVisited', 'true');
  };

  return (
    <ThemeProvider>
      {showIntro && <IntroVideo onVideoEnd={handleVideoEnd} />}
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contribute" element={<Contribute />} />
          <Route path="/about" element={<About />} />

          <Route path="/support" element={<Support />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
