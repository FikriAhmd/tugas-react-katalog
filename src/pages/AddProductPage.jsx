import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function AddProductPage() {
  const { addLocalProduct } = useAppContext();
  const navigate = useNavigate();

  // Form State
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "electronics",
    description: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Nama produk wajib diisi.";
    else if (form.title.trim().length < 3) newErrors.title = "Nama minimal 3 karakter.";

    if (!form.price || Number(form.price) <= 0) newErrors.price = "Harga harus lebih dari 0.";
    if (!form.description.trim() || form.description.length < 10) {
      newErrors.description = "Deskripsi minimal 10 karakter.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    addLocalProduct({
      id: Date.now(), // ID unik lokal
      title: form.title,
      price: Number(form.price),
      category: form.category,
      description: form.description,
      image: "https://via.placeholder.com/200?text=Produk+Baru",
    });

    navigate("/katalog");
  };

  return (
    <div className="form-container">
      <h2>Tambah Produk Baru (Lokal)</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Nama Produk</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          {errors.title && <small className="error-text">{errors.title}</small>}
        </div>

        <div className="form-group">
          <label>Harga ($)</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          {errors.price && <small className="error-text">{errors.price}</small>}
        </div>

        <div className="form-group">
          <label>Kategori</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="electronics">electronics</option>
            <option value="jewelery">jewelery</option>
            <option value="men's clothing">men's clothing</option>
            <option value="women's clothing">women's clothing</option>
          </select>
        </div>

        <div className="form-group">
          <label>Deskripsi</label>
          <textarea
            rows="4"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          {errors.description && <small className="error-text">{errors.description}</small>}
        </div>

        <button type="submit" className="btn">Simpan Produk</button>
      </form>
    </div>
  );
}