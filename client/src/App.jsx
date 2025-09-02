
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

import ProductRecommendations from './pages/ProductRecommendations';
import Questionaire from './pages/Questionaire';
import NaturalRemedies from './pages/NaturalRemedies';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
       <Header />
      <Routes>
        <Route path="/" element={<Home />} />
      
        <Route path="/product-recommendations" element={<ProductRecommendations />} />
        <Route path="/questionnaire" element={<Questionaire />} />
        <Route path="/natural-remedies" element={<NaturalRemedies />} />
      </Routes>
            <Footer />

    </Router>
  );
}

export default App;
