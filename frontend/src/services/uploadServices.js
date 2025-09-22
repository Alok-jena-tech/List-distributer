// src/services/fileUpload.js
import { fetchData } from "./api";

export const fileUpload = async (formData) => {
  try {
    const token=JSON.parse(localStorage.getItem("token"))
    if (!token) throw new Error("No token found");

    const response = await fetchData("uploads", {
      method: "POST",
      body: formData,
       headers: {
        Authorization: `Bearer ${token}`, // add token
      }, // do NOT set headers here
    });

    return response;
  } catch (error) {
    console.error("Error uploading file:", error);
  }
};
