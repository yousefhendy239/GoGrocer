import { createContext, useEffect, useState } from "react";
export const ProductsMainContext = createContext();

const ProductContext = ({ children }) => {
  const [products, setproducts] = useState([]);
  const [productsError, setproductsError] = useState("");
  const [productsLoading, setproductsLoading] = useState(true);
  const api_link = import.meta.env.VITE_API_LINK;

  //---pagination
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPage, setTotalPage] = useState(1);

  // ALL PRODUCTS
  const [allproducts, allsetproducts] = useState([]);

  const getProducts = async () => {
    setproductsLoading(true);
    setproductsError("");
    try {
      const req = await fetch(
        `${api_link}api/v1/products?page=${page}&limit=${limit}`,
      );

      const res = await req.json();
      if (!req.ok) throw new Error(res.message);

      setproductsLoading(false);

      setproducts(res.data.products);
      setTotalPage(res.data.total_page);
    } catch (e) {
      setproductsLoading(false);
      setproductsError(e.message);
    }
  };

  const getAllProducts = async () => {
    setproductsLoading(true);
    setproductsError("");
    try {
      const req = await fetch(`${api_link}api/v1/products/`);

      const res = await req.json();
      console.log("ALL PRODUCTS:", res.data.products);
      console.log("TOTAL PRODUCTS:", res.data.products.length);
      if (!req.ok) throw new Error(res.message);

      setproductsLoading(false);

      allsetproducts(res.data.products);
    } catch (e) {
      setproductsLoading(false);
      setproductsError(e.message);
    }
  };

  useEffect(() => {
    getProducts();
  }, [page, limit]);

  useEffect(() => {
    getAllProducts();
  }, []);
  //---------singleProduct

  const getProductById = (id) => products.find((p) => p._id === _id);
  const getHighestPriceProducts = [...allproducts]
    .sort((a, b) => b.price - a.price)
    .slice(0, 4);

  const getCategories = [...new Set(allproducts.map((p) => p.category))];
  // تجيب منتجات مشابهة (من نفس القسم الأول، وبعدين أي منتجات تانية)
  const getRelatedProducts = (id, limit = 4) => {
    const current = getProductById(id);
    const others = products.filter((p) => p._id !== _id);
    const sameCategory = others.filter((p) => p.category === current?.category);
    const rest = others.filter((p) => p.category !== current?.category);
    return [...sameCategory, ...rest].slice(0, limit);
  };

  //---------

  return (
    <ProductsMainContext.Provider
      value={{
        products,
        allproducts,
        getProducts,
        getAllProducts,
        productsError,
        productsLoading,
        page,
        setPage,
        limit,
        setLimit,
        totalPage,
        getProductById,
        getRelatedProducts,
        getCategories,
        getHighestPriceProducts,
      }}
    >
      {children}
    </ProductsMainContext.Provider>
  );
};

export default ProductContext;
