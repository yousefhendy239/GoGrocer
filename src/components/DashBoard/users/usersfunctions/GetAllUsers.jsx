import React from "react";

const GetAllUsers = async () => {
  try {
    const api_link = import.meta.env.VITE_API_LINK;

    const req = await fetch(`${api_link}api/v1/profile/`);
    const res = await req.json();
    console.log(res);

    if (!req.ok) {
      throw new Error(res.message || "Failed to fetch users");
    }

    return res.data;
  } catch (error) {
    console.error("Get All Users Error:", error);
    throw error;
  }
  return <div></div>;
};

export default GetAllUsers;
