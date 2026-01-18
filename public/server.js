const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const productRoutes = require("./routes/products");
const reviewRoutes = require("./routes/reviews");

const app = express();
app.use(express.json());
app.use(express.static("public"));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.error("MongoDB error:", err.message));

app.get("/", (req, res) => res.send("Sneaker Store API is running"));

app.use("/products", productRoutes);
app.use("/products/:productId/reviews", reviewRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
