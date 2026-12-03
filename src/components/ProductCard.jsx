import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function ProductCard({ product }) {
  const { favorites, toggleFavorite } = useAppContext();
  const isFav = favorites.some((item) => item.id === product.id);

  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <span className="badge">{product.category}</span>
      <h3>{product.title}</h3>
      <p className="price">${product.price}</p>
      <div className="card-actions">
        <Link to={`/katalog/${product.id}`} className="btn">Detail</Link>
        <button onClick={() => toggleFavorite(product)} className="btn-outline">
          {isFav ? "❤️ Tersimpan" : "🤍 Favorit"}
        </button>
      </div>
    </div>
  );
}