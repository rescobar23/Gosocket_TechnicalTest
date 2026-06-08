import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import InfoPage from "./pages/InfoPage";

export default function TechnicalAppTest(){
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<HomePage />}
         />
         <Route
          path="/info/:id"
          element={<InfoPage />} />
      </Routes>
    </BrowserRouter>
  );
}