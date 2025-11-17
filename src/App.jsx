import React, { useEffect } from "react";
import gsap from "gsap";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layouts/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Footer from "./components/layouts/Footer.jsx";

const App = () => {
  useEffect(() => {
    gsap.to("body", {
      opacity: 1,
      duration: 1,
    });
  }, []);

  return (
    <div className='min-h-screen flex bg-slate-50 text-black flex-col'>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
