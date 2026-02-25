const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// koneksi database
const db = require("./db");

// import route
const suratMasukRoute = require("./route/suratMasukRoute");
const bukuSuratRoute = require("./route/bukuSuratRoute");
const kodeTipeRoute = require("./route/kodeTipeRoute");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // agar file bisa diakses

// API routes
app.use("/api/surat-masuk", suratMasukRoute);
app.use("/api/bukusurat", bukuSuratRoute); // <-- route buku surat
app.use("/api/tipe-surat", kodeTipeRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
