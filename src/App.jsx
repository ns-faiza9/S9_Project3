import { BrowserRouter, Routes, Route } from "react-router-dom";
import Master from "./components/Master";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import "./components/styles.css";

import bgVideo from "./assets/graphics .mp4";


export default function App() {
  return (
    <BrowserRouter>
      <video className="bg-video" autoPlay muted loop playsInline>
        <source src={bgVideo} type="video/mp4" />
      </video>

      <Master />

      <Routes>
        <Route
          path="/"
          element={
            <h1 className="main-title">
              Hi! I am Naseera.
              <br />
              Welcome to my portfolio!
            </h1>
          }
        />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
