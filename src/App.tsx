import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import MainSight from "./pages/MainSight";
import Sights from "./pages/Sights";
import Photos from "./pages/Photos";

function App() {
  return (
    <div className="app">
      <nav>
        <Link to="/">Главная</Link>
        <Link to="/about">О Киеве</Link>
        <Link to="/main-sight">Главная достопримечательность</Link>
        <Link to="/sights">Другие достопримечательности</Link>
        <Link to="/photos">Фотографии</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/main-sight" element={<MainSight />} />
        <Route path="/sights" element={<Sights />} />
        <Route path="/photos" element={<Photos />} />
      </Routes>
    </div>
  );
}

export default App;
