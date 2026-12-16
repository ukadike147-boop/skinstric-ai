import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Name from "./pages/Name";
import Location from "./pages/Location";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/name" element={<Name />} />
        <Route path="/location" element={<Location />} />
      </Routes>
    </BrowserRouter>
  );
}
