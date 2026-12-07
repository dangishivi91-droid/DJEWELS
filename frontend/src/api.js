const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

async function request(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`;
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const token = localStorage.getItem("authToken");
  if (token) {
    headers["Authorization"] = `Token ${token}`;
  }

  try {
    const response = await fetch(url, { ...options, headers });
    let data;
    try {
      data = await response.json();
    } catch (e) {
      data = {};
    }
    if (!response.ok) {
      throw new Error(data.error || `Request failed with status ${response.status}`);
    }
    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Backend se connect nahi ho pa raha. Django server check karo.");
    }
    throw error;
  }
}

export const api = {
  signup: (userData) => request("/signup/", { method: "POST", body: JSON.stringify(userData) }),
  login: (credentials) => request("/login/", { method: "POST", body: JSON.stringify(credentials) }),
  logout: () => request("/logout/", { method: "POST" }),
  contact: (formData) => request("/contact/", { method: "POST", body: JSON.stringify(formData) }),
};
