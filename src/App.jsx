
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PortfolioPage from "./pages/PortfolioPage";
import PosterWorks from "./pages/PosterWorks";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<PortfolioPage />} />
          <Route path="/posters" element={<PosterWorks />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
