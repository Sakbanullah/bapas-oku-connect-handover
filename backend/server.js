const express = require("express");
const dotenv = require("dotenv");
const db = require("./db");
const suratMasukRoute = require("./route/suratMasukRoute");
const cors = require("cors");
const app = express();

dotenv.config();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // agar file bisa diakses

app.use("/api/surat-masuk", suratMasukRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
