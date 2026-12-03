import { useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import StatusMessage from "../components/StatusMessage";

export default function CatalogPage() {
  const { products, categories, loading, error } = useProducts();
  const { localProducts } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams(); // URL State

  // Baca parameter dari URL
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "default";
  const page = Number(searchParams.get("page")) || 1;
  const itemsPerPage = 6;

  // Helper untuk update URL State
  const updateParams = (newParams) => {
    const current = Object.fromEntries(searchParams.entries());
    setSearchParams({ ...current, ...newParams });
  };

  if (loading) return <StatusMessage type="loading" message="⏳ Memuat data produk dari API..." />;
  if (error) return <StatusMessage type="error" message={`❌ Terjadi kesalahan: ${error}`} />;

  // Gabungkan data API + data dari Form Lokal
  const combinedProducts = [...localProducts, ...products];

  // 1. Search & 2. Filter
  const filtered = combinedProducts.filter((item) => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || item.category === category;
    return matchSearch && matchCategory;
  });

  // 3. Sorting
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "name-asc") return a.title.localeCompare(b.title);
    return 0;
  });

  // 4. Pagination
  const totalPages = Math.ceil(sorted.length / itemsPerPage);
  const paginatedItems = sorted.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div>
      <h2>Katalog Produk</h2>

      {/* Kontrol Search, Filter, Sorting */}
      <div className="controls">
        <input
          type="text"
          placeholder="Cari nama produk..."
          value={search}
          onChange={(e) => updateParams({ search: e.target.value, page: 1 })}
        />

        <select
          value={category}
          onChange={(e) => updateParams({ category: e.target.value, page: 1 })}
        >
          <option value="all">Semua Kategori</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select value={sort} onChange={(e) => updateParams({ sort: e.target.value })}>
          <option value="default">Urutkan: Default</option>
          <option value="name-asc">Nama (A - Z)</option>
          <option value="price-asc">Harga (Termurah)</option>
          <option value="price-desc">Harga (Termahal)</option>
        </select>
      </div>

      {/* Empty State vs List Data */}
      {paginatedItems.length === 0 ? (
        <StatusMessage type="empty" message="🔍 Produk tidak ditemukan. Coba kata kunci lain." />
      ) : (
        <div className="grid">
          {paginatedItems.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={(newPage) => updateParams({ page: newPage })}
      />
    </div>
  );
}