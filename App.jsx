import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Loader from "./components/Loader"; // Mantine loaderimiz

// Sahifalarni lazy-loading orqali import qilamiz
// Har bir sahifa faqat unga o'tilganda yuklanadi
const MainPage = lazy(() => import("./pages/MainPage"));
const BooksPage = lazy(() => import("./pages/BooksPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
// Kelajakda qo'shiladigan sahifalar uchun ham shunday qilinadi

function App() {
  return (
    <BrowserRouter>
      {/* Bu yerda umumiy bo'lgan Header yoki Navbar bo'lishi mumkin */}
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          {/* Boshqa route'lar... */}
        </Routes>
      </Suspense>
      {/* Bu yerda umumiy bo'lgan Footer bo'lishi mumkin */}
    </BrowserRouter>
  );
}

export default App;
