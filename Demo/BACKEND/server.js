const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/api/products", productRoutes);

const frontendPath = path.join(__dirname, "../FRIONTEND");
app.use(express.static(frontendPath));
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "INDEX.HTML"));
});

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || "0.0.0.0";
app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});