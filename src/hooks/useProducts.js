import { useState, useEffect } from "react";
import { fetchAllProducts, fetchCategories } from "../services/productService";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      try {
        setLoading(true);
        const [prodData, catData] = await Promise.all([
          fetchAllProducts(),
          fetchCategories(),
        ]);
        if (isMounted) {
          setProducts(prodData);
          setCategories(catData);
          setError(null);
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  return { products, categories, loading, error };
}