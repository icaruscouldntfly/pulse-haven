import { RequestHandler } from "express";

const CLOUDFLARE_WORKER_URL = "https://nexpoint.workers.dev";

export const getProducts: RequestHandler = async (req, res) => {
  try {
    const response = await fetch(`${CLOUDFLARE_WORKER_URL}/api/products`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};

export const getCategories: RequestHandler = async (req, res) => {
  try {
    const response = await fetch(`${CLOUDFLARE_WORKER_URL}/api/categories`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
};

export const getOrders: RequestHandler = async (req, res) => {
  try {
    const response = await fetch(`${CLOUDFLARE_WORKER_URL}/api/orders`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
};

export const createOrder: RequestHandler = async (req, res) => {
  try {
    const response = await fetch(`${CLOUDFLARE_WORKER_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ error: "Failed to create order" });
  }
};

export const updateProductStock: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await fetch(
      `${CLOUDFLARE_WORKER_URL}/api/products/${id}/stock`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(req.body),
      },
    );
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error updating stock:", error);
    res.status(500).json({ error: "Failed to update stock" });
  }
};
