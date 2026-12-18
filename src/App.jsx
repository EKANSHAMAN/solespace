import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductListing from './pages/ProductListing'
import Bag from "./pages/Bag";
import Coupons from "./pages/Coupons";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<ProductListing />} />
          <Route path="/bag" element={<Bag />} />
          <Route path="/coupons" element={<Coupons />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App