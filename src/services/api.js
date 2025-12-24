const API_BASE_URL = "https://idc-backend-1.onrender.com";
export default API_BASE_URL;

// Generate Token
export const generateToken = async (customerName, serviceType) => {
  const response = await fetch(
    `${API_BASE_URL}/api/tokens/generate-token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category: serviceType || "general",
        customerName
      })
    }
  );

  return response.json();
};

// Call Next Token
export const callNextToken = async (counterId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_BASE_URL}/api/tokens/next-token`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ counterId })
    }
  );

  return response.json();
};
