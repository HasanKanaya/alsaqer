const express = require("express");
const path = require("path");
const cors = require("cors");
const adminRoutes = require("./routes/admin");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;
const orderRoutes = require("./routes/orders");

// middleware أساسي
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/reviews", require("./routes/reviews"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/products", require("./routes/products"));
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);

// route اختباري
app.get("/api/test", (req, res) => {
  res.json({ message: "الخادم يعمل بنجاح! ✅" });
});

app.listen(PORT, () => {
  console.log(`✅ الخادم يعمل على http://localhost:${PORT}`);
});
