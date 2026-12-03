import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function HomePage() {
  const { favorites, localProducts } = useAppContext();

  return (
    <section className="hero">
      <h1>Selamat Datang di Katalog TokoKita</h1>
      <p>Jelajahi berbagai produk pilihan dengan fitur pencarian, filter, dan manajemen data.</p>
      <div className="stats">
        <div className="stat-card">Produk Favorit: <strong>{favorites.length}</strong></div>
        <div className="stat-card">Produk Tambahan Lokal: <strong>{localProducts.length}</strong></div>
      </div>
      <Link to="/katalog" className="btn">Mulai Jelajahi Katalog →</Link>
    </section>
  );
}