const API = "https://692f930f778bbf9e006dd560.mockapi.io/products";

export const getProducts = async () => {
  const res = await fetch(API);
  return res.json();
};

export const getProduct = async (id) => {
  const res = await fetch(`${API}/${id}`);
  return res.json();
};

export const createProduct = async (product) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return res.json();
};

export const updateProduct = async (id, product) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return res.json();
};

export const deleteProduct = async (id) => {
  await fetch(`${API}/${id}`, { method: "DELETE" });
};