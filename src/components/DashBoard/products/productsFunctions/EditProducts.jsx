import { useState } from "react";
import { FiX } from "react-icons/fi";

const EditProducts = ({ product, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: product.name || "",
    category: product.category || "",
    price: product.price || "",
    unit: product.unit || "",
    description: product.description || "",
    image: null,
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

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    Object.entries(formData).forEach(([key, value]) => {
      if (
        key !== "image" &&
        (!value || (typeof value === "string" && !value.trim()))
      ) {
        newErrors[key] = "This field is required";
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onUpdate(formData);
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-text-primary outline-none focus:border-brand-primary";

  const errorClass = "mt-1 text-xs text-red-500";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-border bg-surface shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-5">
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              Edit Product
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Update the product information below.
            </p>
          </div>

          <button type="button" onClick={onClose}>
            <FiX size={22} />
          </button>
        </div>

        {/* Form */}
        <form className="space-y-5 p-5" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Product Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
              placeholder="Product name"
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
                <option value="Drinks">Drinks</option>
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
                type="number"
                min="0"
                value={formData.price}
                onChange={handleChange}
                className={inputClass}
              />
              {errors.price && <p className={errorClass}>{errors.price}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Unit</label>
              <input
                name="price"
                type="number"
                min="0"
                value={formData.unit}
                onChange={handleChange}
                className={inputClass}
              />
              {errors.unit && <p className={errorClass}>{errors.unit}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Image (Optional)
              </label>
              <input
                name="image"
                type="file"
                accept="image/*"
                onChange={handleChange}
                className={inputClass}
              />
              <p className="mt-1 text-xs text-text-secondary">
                Leave empty to keep the current image.
              </p>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Description
            </label>
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              className={inputClass}
              placeholder="Product description"
            />
            {errors.description && (
              <p className={errorClass}>{errors.description}</p>
            )}
          </div>

          {/* Actions */}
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
              className="rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white hover:bg-brand-secondary"
            >
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProducts;
