import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">
        <p>© 2026 Aplikasi Katalog React - Tugas Pengembangan Web</p>
      </footer>
    </>
  );
}