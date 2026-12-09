import Swal from "sweetalert2";

const DeleteProduct = async ({ name, _id, getProducts }) => {
  const result = await Swal.fire({
    title: `Do you want to delete ${name}?`,
    showDenyButton: true,
    showCancelButton: false,
    confirmButtonText: "Delete",
    denyButtonText: "Cancel",
  });

  if (result.isConfirmed) {
    try {
      const api_link = import.meta.env.VITE_API_LINK;

      const req = await fetch(`${api_link}api/v1/products/${_id}`, {
        method: "DELETE",
      });

      const res = await req.json();

      if (!req.ok) {
        throw new Error(res.message || "Failed to delete product");
      }

      await getProducts();

      Swal.fire(
        "Deleted!",
        res.message || "Product deleted successfully",
        "success",
      );
    } catch (error) {
      Swal.fire("Error!", error.message, "error");
    }
  } else if (result.isDenied) {
    Swal.fire(`${name} is not deleted`, "", "info");
  }
};
export default DeleteProduct;
