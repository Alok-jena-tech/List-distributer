const API_URL = `${import.meta.env.VITE_BACKEND_URL}`;

export const fetchData = async (endpoint, options) => {
  const response = await fetch(`${API_URL}/${endpoint}`, options);
  if (!response) {
    throw new Error("Network was not working...");

  }
  return  response.json();
};
