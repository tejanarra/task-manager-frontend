import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "@/features/landing/pages/LandingPage";
import Navbar from "@/shared/components/Navbar";
import Footer from "@/shared/components/Footer";

export default function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={`app-container ${theme}`}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <Routes>
        <Route path="/" element={<LandingPage theme={theme} />} />
      </Routes>

      <Footer theme={theme} />
    </div>
  );
}
