import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import { Navbar } from './components/Navbar';

function App() {
  return (
    <Router>
      <ThemeProvider>
        <div className="min-h-screen">
          <div className="fixed inset-0 -z-10">
            <video
              autoPlay
              loop
              muted
              className="w-full h-full object-cover opacity-10"
              src="https://player.vimeo.com/external/477735667.sd.mp4?s=2ca48835d27cd1b4b87d2c6c63699ddf4a8c4c38&profile_id=164&oauth2_token_id=57447761"
            />
          </div>
          <Navbar />
          <main className="pt-16 container mx-auto px-4 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<div>Home Page Coming Soon</div>} />
              <Route path="/cart" element={<div>Cart Page Coming Soon</div>} />
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </Router>
  );
}

export default App;