import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Contribute from './pages/Contribute';
import About from './pages/About';
import IntroVideo from './components/ui/IntroVideo';
import Support from './pages/Support';
import Lavit from './pages/Lavit';
import { ThemeProvider } from './context/ThemeContext.jsx';

// Separate component to access useLocation
const AppContent = () => {
  const [showIntro, setShowIntro] = useState(true);
  const location = useLocation();

  const handleVideoEnd = () => {
    setShowIntro(false);
  };

  // Don't show intro on the Lavit page
  const shouldShowVideo = showIntro && location.pathname !== '/lavit';

  return (
    <>
      {shouldShowVideo && <IntroVideo onVideoEnd={handleVideoEnd} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contribute" element={<Contribute />} />
        <Route path="/about" element={<About />} />
        <Route path="/support" element={<Support />} />
        <Route path="/lavit" element={<Lavit />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
