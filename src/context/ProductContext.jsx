import { createContext, useEffect, useState } from "react";

export const ProductsMainContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:7000";

const getId = (p) => String(p?.id ?? p?._id ?? "");

const ProductContext = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [productsError, setProductsError] = useState("");
  const [productsLoading, setProductsLoading] = useState(true);

  const getProducts = async () => {
    setProductsLoading(true);
    setProductsError("");
    try {
      const req = await fetch(`${API_URL}/api/v1/products`);
      const res = await req.json();

      if (!req.ok) {
        throw new Error(res.message || "Failed to fetch products");
      }

      const list = Array.isArray(res) ? res : res.data || [];
      setProducts(list);
    } catch (e) {
      setProductsError(e.message || "Something went wrong");
    } finally {
      setProductsLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const getProductById = (id) =>
    products.find((p) => getId(p) === String(id));

  const getHighestRatedProducts = [...products]
    .sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))
    .slice(0, 4);

  const getCategories = [
    "All",
    ...new Set(products.map((p) => p.category).filter(Boolean)),
  ];

  const getRelatedProducts = (id, limit = 4) => {
    const current = getProductById(id);
    const others = products.filter((p) => getId(p) !== String(id));
    const sameCategory = others.filter((p) => p.category === current?.category);
    const rest = others.filter((p) => p.category !== current?.category);
    return [...sameCategory, ...rest].slice(0, limit);
  };

  return (
    <ProductsMainContext.Provider
      value={{
        products,
        productsError,
        productsLoading,
        getProducts,
        getProductById,
        getRelatedProducts,
        getHighestRatedProducts,
        getCategories,
      }}
    >
      {children}
    </ProductsMainContext.Provider>
  );
};

export default ProductContext;