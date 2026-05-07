# Express MySQL Products API

Simple Node.js project with Express and MySQL.

The app can:

- start an Express server;
- connect to a MySQL database;
- create a `products` table;
- add products with `POST`;
- get products with `GET`.

## Technologies

- Node.js
- Express.js
- MySQL
- mysql2
- dotenv
- Postman

## Project Structure

```text
project/
├── db.js
├── index.js
├── setup.js
├── .env
├── package.json
└── package-lock.json

```

API Routes
GET /
http://localhost:3333/

Response:

{
"message": "Hello, World!"
}
GET /products
http://localhost:3333/products

Returns all products from the database.

Example response:

{
"message": "Products fetched successfully.",
"data": [
{
"id": 1,
"name": "Laptop",
"price": "999.99"
}
]
}
POST /products
http://localhost:3333/products

Body example:

{
"name": "Phone",
"price": 499.99
}

Response:

{
"message": "Product created successfully.",
"data": {
"id": 2,
"name": "Phone",
"price": 499.99
}
}
Check Data in MySQL
USE product_db;

SELECT
id,
name,
price
FROM products;
Result

The project shows how to create a basic Express API connected to a MySQL database.
