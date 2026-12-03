import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProductById } from "../services/productService";
import { useAppContext } from "../context/AppContext";
import StatusMessage from "../components/StatusMessage";

export default function DetailPage() {
  const { id } = useParams();
  const { localProducts } = useAppContext();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Cek dulu apakah produk berasal dari input form lokal
    const foundLocal = localProducts.find((item) => String(item.id) === String(id));
    if (foundLocal) {
      setProduct(foundLocal);
      setLoading(false);
      return;
    }

    // Jika tidak ada di lokal, ambil dari API
    const getDetail = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getDetail();
  }, [id, localProducts]);

  if (loading) return <StatusMessage type="loading" message="⏳ Memuat detail produk..." />;
  if (error) return <StatusMessage type="error" message={`❌ ${error}`} />;
  if (!product) return <StatusMessage type="empty" message="Produk tidak ditemukan." />;

  return (
    <div className="detail-card">
      <Link to="/katalog" className="btn-outline">← Kembali ke Katalog</Link>
      <div className="detail-content">
        <img src={product.image} alt={product.title} />
        <div>
          <span className="badge">{product.category}</span>
          <h2>{product.title}</h2>
          <p className="price">${product.price}</p>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
}