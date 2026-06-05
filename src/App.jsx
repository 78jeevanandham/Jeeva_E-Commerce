import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import About from './pages/About';
import ProductDetailModal from './components/ProductDetailModal';

export default function App() {
  return (
    <BrowserRouter basename="/Jeeva_E-Commerce">
      <div className="min-h-screen bg-gray-50/50 text-gray-900 antialiased selection:bg-indigo-500 selection:text-white">
        <Navbar />
        {/* Universal item popup overlay handler */}
        <ProductDetailModal />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}