import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Definition from "./Pages/Definition";
import Dictionary from "./Pages/Dictionary";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home page now redirects to /dictionary */}
        <Route path="/" element={<Navigate to="/dictionary" replace />} />

        <Route path="/definition" element={<Definition />} />
        <Route path="/dictionary" element={<Dictionary />} />

        {/* Catch all for unknown routes */}
        <Route
          path="*"
          element={
            <h1 className="text-center text-3xl mt-20 font-bold">
              Page Not Found
            </h1>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
