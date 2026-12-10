import React, { useContext } from "react";
import { ProductsMainContext } from "../../context/ProductContext";
import { Link } from "react-router-dom";

const Shopbycategoreis = () => {
  const { allproducts, getCategories } = useContext(ProductsMainContext);

  return (
    <section className="px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-3">
          <span className="text-sm font-bold uppercase tracking-[3px] text-brand-primary">
            Explore our store
          </span>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-heading text-4xl font-normal text-text-primary md:text-5xl">
              Shop by Aisle
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {getCategories.map((category) => {
            const categoryProduct = allproducts.find(
              (p) => p.category === category,
            );

            return (
              <Link
                key={category}
                to={`/products?category=${encodeURIComponent(category)}`}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={categoryProduct?.image_url}
                    alt={category}
                    className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-4">
                  <h3 className="font-heading text-lg text-text-primary capitalize">
                    {category}
                  </h3>

                  <span className="mt-4 inline-block text-sm font-bold text-text-primary">
                    Explore →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Shopbycategoreis;
