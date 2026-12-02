import React, { useEffect, useState } from "react";
import { CATEGORIES } from "./productsData";
import ProductsHeader from "./ProductsHeader";
import CategoryFilter from "./CategoryFilter";
import SearchInput from "./SearchInput";
import ProductCard from "./ProductCard";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const matchesFilters = (product, category, query) =>
  (category === "All" || product.category === category) &&
  (product.name || "").toLowerCase().includes(query.trim().toLowerCase());

const Products = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${API_URL}/api/products`, {
          signal: controller.signal,
        });
        const result = await res.json();

        if (!res.ok) {
          throw new Error(result.message || "Failed to fetch products");
        }

        const list = Array.isArray(result) ? result : result.data || [];
        setAllProducts(list);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
    return () => controller.abort();
  }, []);

  const products = allProducts.filter((p) =>
    matchesFilters(p, category, query)
  );

  return (
    <div className="p-3.5 bg-background">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <ProductsHeader />

        <section className="flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
          <CategoryFilter
            categories={CATEGORIES}
            active={category}
            onChange={setCategory}
          />
          <SearchInput value={query} onChange={setQuery} />
        </section>

        <div className="flex items-center justify-between py-4 text-[11px] font-medium">
          <span>{products.length} products</span>
          <span>Sort: Featured</span>
        </div>

        {loading && <p className="py-8 text-center">Loading products...</p>}
        {!loading && error && (
          <p className="py-8 text-center text-red-500">{error}</p>
        )}
        {!loading && !error && products.length === 0 && (
          <p className="py-8 text-center">No products found.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product._id || product.id}
                product={product}
              />
            ))}
          </section>
        )}
      </main>
    </div>
  );
};

export default Products;