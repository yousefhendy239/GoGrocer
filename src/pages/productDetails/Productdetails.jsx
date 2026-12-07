import { CartMainContext } from "../../context/CartContext";
import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import {
  FiArrowLeft,
  FiMinus,
  FiPlus,
  FiShield,
  FiTruck,
} from "react-icons/fi";

import { ProductsMainContext } from "../../context/ProductContext";
import ProductCard from "../products/ProductCard";

const Productdetails = () => {
  // 1. Get product ID from URL
  const { id } = useParams();

  const navigate = useNavigate();
  const location = useLocation();

  // 2. Get products from Context
  const { products } = useContext(ProductsMainContext);
  const { addToCart } = useContext(CartMainContext);

  // 3. Local states
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [quantity, setQuantity] = useState(1);

  // 4. Fetch single product from Backend
  useEffect(() => {
    window.scrollTo(0, 0);
    setQuantity(1);

    const controller = new AbortController();

    const getSingleProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);

        const response = await fetch(
          `https://go-grocer-back-end.vercel.app/api/v1/products/${id}`,
          { signal: controller.signal },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch product");
        }

        setProduct(result.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    if (id) {
      getSingleProduct();
    } else {
      setError("Product ID is missing");
      setLoading(false);
    }

    return () => {
      controller.abort();
    };
  }, [id]);

  // 5. Back button
  const handleBack = () => {
    if (location.key !== "default") {
      navigate(-1);
    } else {
      navigate("/products");
    }
  };

  // 6. Loading
  if (loading) {
    return <p className="p-10 text-center">Loading product...</p>;
  }

  // 7. Error
  if (error) {
    return (
      <main className="min-h-[60vh] px-5 py-16 text-center">
        <h1 className="mb-4 text-xl font-bold">
          Something went wrong: {error}
        </h1>

        <Link to="/products" className="text-brand-accent underline">
          Back to products
        </Link>
      </main>
    );
  }

  // 8. Product not found
  if (!product) {
    return (
      <main className="min-h-[60vh] bg-background px-5 py-16 text-center">
        <h1 className="mb-4 text-2xl font-bold text-text-primary">
          Product not found
        </h1>

        <Link to="/products" className="text-brand-accent underline">
          Back to products
        </Link>
      </main>
    );
  }

  // 9. Destructure product data
  const {
    _id,
    name,
    category,
    price,
    image_url,
    description,
    unit = "each",
  } = product;

  // Rating
  const rating =
    typeof product.rating === "object"
      ? (product.rating?.rate ?? 0)
      : (product.rating ?? 0);

  const reviews = product.rating?.count ?? product.reviews ?? 0;

  // Badge
  const badge = product.badge ?? (rating >= 4 ? "Bestseller" : null);

  // 10. Related products
  const related = products
    .filter((p) => String(p._id) !== String(_id))
    .sort((a, b) => {
      if (a.category === category && b.category !== category) {
        return -1;
      }

      if (b.category === category && a.category !== category) {
        return 1;
      }

      return 0;
    })
    .slice(0, 4);

  // 11. Add product to cart
  const handleAddToCart = () => {
    addToCart?.(
      {
        ...product,
        id: product._id,
        title: product.name,
      },
      quantity,
    );
  };

  return (
    <main className="bg-background px-5 py-8 text-text-primary">
      <div className="mx-auto max-w-310">
        {/* Back button */}
        <button
          onClick={handleBack}
          className="mb-6 flex items-center gap-2 text-xs text-text-secondary transition hover:text-brand-primary"
        >
          <FiArrowLeft /> Back to products
        </button>

        {/* Product details */}
        <section className="grid gap-10 md:grid-cols-[320px_1fr]">
          {/* Product image */}
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-white">
            <img
              src={image_url}
              alt={name}
              className="size-full object-contain p-6"
            />

            {badge && (
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase text-brand-primary shadow-sm">
                {badge}
              </span>
            )}
          </div>

          {/* Product information */}
          <div className="space-y-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">
              {category}
            </p>

            <h1 className="font-heading text-4xl text-text-primary md:text-5xl">
              {name}
            </h1>

            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1 font-bold text-star">
                <FaStar /> {rating}
              </span>

              <span className="h-3 w-px bg-border" />

              <span className="text-text-secondary">{reviews} reviews</span>
            </div>

            <p className="text-2xl font-bold">
              ${Number(price).toFixed(2)}{" "}
              <span className="text-xs font-normal text-text-secondary">
                / {unit}
              </span>
            </p>

            <p className="max-w-lg text-sm leading-relaxed text-text-secondary">
              {description}
            </p>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-4 border-y border-border py-4">
              <div className="flex items-center gap-4 rounded-full border border-border px-3 py-2">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <FiMinus />
                </button>

                <span className="w-4 text-center text-sm font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <FiPlus />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 rounded-full bg-brand-primary py-3 text-sm font-bold text-white transition hover:opacity-90"
              >
                Add to cart · ${(Number(price) * quantity).toFixed(2)}
              </button>
            </div>

            {/* Delivery information */}
            <div className="grid gap-4 text-xs sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <FiTruck className="mt-0.5 text-lg" />

                <div>
                  <p className="font-bold">Delivery in 60 minutes</p>

                  <p className="text-text-secondary">Free on orders over $35</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FiShield className="mt-0.5 text-lg" />

                <div>
                  <p className="font-bold">Freshness guaranteed</p>

                  <p className="text-text-secondary">Or your money back</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related products */}
        <section className="mt-16">
          <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">
            You may also like
          </p>

          <h2 className="mb-6 font-heading text-3xl">More fresh finds</h2>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard
                key={p._id}
                product={{
                  ...p,
                  id: p._id,
                  title: p.name,
                }}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Productdetails;
