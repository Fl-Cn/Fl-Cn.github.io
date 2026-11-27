import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Hobbies from "./pages/Hobbies";
import Interests from "./pages/Interests";
import Learning from "./pages/Learning";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/hobbies" element={<Hobbies />} />
      <Route path="/interests" element={<Interests />} />
      <Route path="/learning" element={<Learning />} />

    </Routes>
  );
}