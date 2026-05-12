export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function getRestaurantId() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("restaurantId");
}

export function logout() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("token");
  localStorage.removeItem("restaurantId");
  window.location.href = "/login";
}

export function getUserFromToken(token: string | null = null) {
  try {
    const t = token || getToken();
    if (!t) return null;
    
    const payload = t.split(".")[1];
    const decoded = JSON.parse(atob(payload));
    return decoded;
  } catch (err) {
    return null;
  }
}

export function decodeToken() {
  return getUserFromToken();
}

