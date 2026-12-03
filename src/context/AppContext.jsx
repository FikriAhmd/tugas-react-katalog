import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [localProducts, setLocalProducts] = useState([]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      return exists ? prev.filter((item) => item.id !== product.id) : [...prev, product];
    });
  };

  const addLocalProduct = (newProduct) => {
    setLocalProducts((prev) => [newProduct, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{ darkMode, toggleTheme, favorites, toggleFavorite, localProducts, addLocalProduct }}
    >
      <div className={darkMode ? "app dark" : "app light"}>{children}</div>
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);