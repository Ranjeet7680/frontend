import API_BASE_URL from "./api";

export const generateToken = async (data) => {
  const res = await fetch(`${API_BASE_URL}/api/generate-token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};
