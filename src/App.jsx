import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HostLayout from './components/HostLayout';
import Intro from './pages/Intro'; 
import Vans from './pages/Vans';
import Reviews from './pages/Reviews';
import Income from './pages/Income';

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Intro />} /> {/* The root path now renders the Intro page */}
          <Route path="/vans" element={<Vans />} /> {/* A separate route for the main Vans page */}
          
          <Route path="/host" element={<HostLayout />}>
            <Route index element={<Vans />} />
            <Route path="income" element={<Income />} />
            <Route path="vans" element={<Vans />} />
            <Route path="reviews" element={<Reviews />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};

export default App;