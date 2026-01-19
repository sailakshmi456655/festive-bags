import { BrowserRouter, Routes, Route } from "react-router-dom";
import FestiveBags from "./components/FestiveBags";
import ProductDetail from "./components/ProductDetail";
import Footer from "./components/Footer";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FestiveBags />} />
        <Route path="/product/:handle" element={<ProductDetail />} />

      </Routes>
      <Footer />
    </BrowserRouter>
  );
}