// const editProduct = async (id, updatedData) => {
//   try {
//     const response = await fetch(`${import.meta.env.VITE_API}/products/${id}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(updatedData),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Failed to update product");
//     }

//     return data;
//   } catch (error) {
//     console.error(error);
//     throw error;
//   }
// };
// coment
