import Swal from "sweetalert2";

const UpdateProducts = async ({
  _id,
  formData,
  onClose,
  getAllProducts,
  getProducts,
}) => {
  try {
    const api_link = import.meta.env.VITE_API_LINK;

    const data = new FormData();

    data.append("name", formData.name);
    data.append("category", formData.category);
    data.append("price", formData.price);
    data.append("unit", formData.unit);
    data.append("description", formData.description);

    // Send image only if user selected a new one
    if (formData.image) {
      data.append("image", formData.image);
    }

    const req = await fetch(`${api_link}api/v1/products/${_id}`, {
      method: "PUT",
      body: data,
    });

    const res = await req.json();

    if (!req.ok) {
      throw new Error(res.message || "Failed to update product");
    }

    await getProducts();
    await getAllProducts();

    onClose();

    Swal.fire(
      "Updated!",
      res.message || "Product updated successfully",
      "success",
    );
  } catch (error) {
    Swal.fire("Error!", error.message, "error");
  }

  return;
};

export default UpdateProducts;
