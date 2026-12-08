import { useState, useContext } from "react";
import { ProductsMainContext } from "../../../../context/ProductContext";
import { FiX } from "react-icons/fi";

const AddProduct = ({ onClose }) => {
  const { getProducts } = useContext(ProductsMainContext);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    unit: "",
    image: null,
    description: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    Object.entries(formData).forEach(([key, value]) => {
      if (!value || (typeof value === "string" && !value.trim())) {
        newErrors[key] = "This field is required";
      }
      if (Number(formData.price) <= 0) {
        newErrors.price = "Price must be greater than 0";
      }

      if (Number(formData.unit) <= 0) {
        newErrors.unit = "Quantity must be greater than 0";
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      setLoading(true);
      setApiError("");

      const data = new FormData();

      data.append("name", formData.name);
      data.append("category", formData.category);
      data.append("price", formData.price);
      data.append("unit", formData.unit);
      data.append("description", formData.description);
      data.append("image", formData.image);

      const api_link = import.meta.env.VITE_API_LINK;

      const req = await fetch(`${api_link}api/v1/products/addproduct`, {
        method: "POST",
        body: data,
      });

      const res = await req.json();

      if (!req.ok) {
        throw new Error(res.message || "Failed to add product");
      }

      await getProducts();
      onClose();
    } catch (error) {
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-text-primary outline-none focus:border-brand-primary";

  const errorClass = "mt-1 text-xs text-red-500";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-border bg-surface shadow-xl">
        <div className="flex items-center justify-between border-b border-border p-5">
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              Add New Product
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Fill in the product information below.
            </p>
          </div>

          <button type="button" onClick={onClose}>
            <FiX size={22} />
          </button>
        </div>

        <form className="space-y-5 p-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Product Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              type="text"
              placeholder="Enter product name"
              className={inputClass}
            />
            {errors.name && <p className={errorClass}>{errors.name}</p>}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select Category</option>
                <option value="Fruits">Fruits</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Dairy">Dairy</option>
                <option value="Drinks">Beverages</option>
                <option value="Drinks">Bakery</option>
              </select>
              {errors.category && (
                <p className={errorClass}>{errors.category}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Price (EGP)
              </label>
              <input
                name="price"
                value={formData.price}
                onChange={handleChange}
                type="number"
                min="1"
                placeholder="Enter available quantity"
                className={inputClass}
              />
              {errors.price && <p className={errorClass}>{errors.price}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Unit</label>
              <input
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                type="number"
                min="1"
                placeholder="Enter available quantity"
                className={inputClass}
              />
              {errors.unit && <p className={errorClass}>{errors.unit}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Image</label>
              <input
                name="image"
                onChange={handleChange}
                type="file"
                accept="image/*"
                className={inputClass}
              />
              {errors.image && <p className={errorClass}>{errors.image}</p>}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="Write product description..."
              className={inputClass}
            />
            {errors.description && (
              <p className={errorClass}>{errors.description}</p>
            )}
          </div>

          {apiError && <p className="text-sm text-red-500">{apiError}</p>}

          <div className="flex justify-end gap-3 border-t border-border pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-border px-5 py-3 text-sm font-bold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white hover:bg-brand-secondary disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
