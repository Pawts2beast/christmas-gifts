import { Routes, Route, Navigate } from "react-router-dom";
import Ayanna from "./Ayanna.jsx";


export default function App() {
  return (
    <Routes>
      <Route path="/ayanna" element={<Ayanna />} />
      <Route path="*" element={<Navigate to="/ayanna" replace />} />
    </Routes>
  );
}