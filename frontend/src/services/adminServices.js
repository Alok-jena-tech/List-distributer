import { fetchData } from "./api";

export const adminLogin = async (data) => {
  try {
    const response = await fetchData("login", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return response;
  } catch (error) {
    console.error("Error fatch....", error);
  }
};
