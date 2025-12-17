const BASE_URL = "http://localhost:8080";
const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJNYW5vaiIsImlhdCI6MTc2NTk0MTIyNSwiZXhwIjoxNzY1OTQ0ODI1fQ.jkZ_AZtM_20s2N6bOd2gqRWK9Pfe7uNtks_xaSRRlUY"; // manually from login

function authHeader() {
  return { Authorization: `Bearer ${token}` };
}

export async function getProducts() {
  const res = await fetch(`${BASE_URL}/api/products`, {
    headers: authHeader(),
  });
  return await res.json();
}

export async function getCart(cartId) {
  const res = await fetch(`${BASE_URL}/api/carts/${cartId}`, {
    headers: authHeader(),
  });
  return await res.json();
}
export async function createCart(userId) {
  const res = await fetch(`${BASE_URL}/api/carts/user/${userId}`, {
    method: "POST",
    headers: authHeader(),
  });

  return await res.json();
  }
export async function addItemToCart(cartId, productId, quantity) {
  const res = await fetch(
    `${BASE_URL}/api/carts/${cartId}/add?productId=${productId}&quantity=${quantity}`,
    { method: "POST", headers: authHeader() }
  );

  if (!res.ok) {
        const text = await res.text();
        throw new Error(`Add to cart failed: ${res.status} ${text}`);
      }
      return await res.json();
}

