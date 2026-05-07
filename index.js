import "dotenv/config";
import express from "express";
import pool from "./db.js";

const app = express();
const PORT = process.env.PORT || 7658;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello, World!",
  });
});

app.post("/", (req, res) => {
  const data = req.body;

  if (!data || Object.keys(data).length === 0) {
    return res.status(400).json({
      error: "Request body is required.",
    });
  }

  res.status(200).json({
    message: "POST request received successfully.",
    data,
  });
});

app.get("/products", async (req, res, next) => {
  try {
    const [products] = await pool.query(`
      SELECT 
        id,
        name,
        price
      FROM products
      ORDER BY id ASC;
    `);

    res.status(200).json({
      message: "Products fetched successfully.",
      data: products,
    });
  } catch (error) {
    next(error);
  }
});

app.post("/products", async (req, res, next) => {
  try {
    const { name, price } = req.body;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return res.status(400).json({
        error: "Product name is required and must be a non-empty string.",
      });
    }

    const numericPrice = Number(price);

    if (
      price === undefined ||
      price === null ||
      Number.isNaN(numericPrice) ||
      numericPrice <= 0
    ) {
      return res.status(400).json({
        error: "Product price is required and must be a positive number.",
      });
    }

    const sql = `
      INSERT INTO products (name, price)
      VALUES (?, ?);
    `;

    const [result] = await pool.execute(sql, [name.trim(), numericPrice]);

    res.status(201).json({
      message: "Product created successfully.",
      data: {
        id: result.insertId,
        name: name.trim(),
        price: numericPrice,
      },
    });
  } catch (error) {
    next(error);
  }
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found.",
  });
});

app.use((error, req, res, next) => {
  console.error("Server error:", error.message);

  res.status(500).json({
    error: "Internal server error.",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
