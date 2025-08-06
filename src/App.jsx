import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Contact from "./pages/Contact";
import Blog from "./pages/Blog";

import CopyrightBar from "./components/CopyrightBar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
      
      </Routes>
      <Footer />
      <CopyrightBar />
    </>
  );
}

export default App;
