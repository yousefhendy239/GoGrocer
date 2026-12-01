// import Swal from "sweetalert2";

// export const AddProduct = async (productData) => {
//   try {
//     const response = await fetch(`${import.meta.env.VITE_API}/products`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${localStorage.getItem("token")}`,
//       },
//       body: JSON.stringify(productData),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Failed to add product");
//     }

//     await Swal.fire("Added!", "Product added successfully.", "success");

//     return true;
//   } catch (error) {
//     Swal.fire("Error!", error.message, "error");
//     return false;
//   }
// };
// comment
