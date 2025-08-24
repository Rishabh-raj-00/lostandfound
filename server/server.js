// server/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const itemRoutes = require("./routes/items");
const commentRoutes = require("./routes/comments");
const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));
app.get("/", (req, res) => res.json({ ok: true, service: "lostfound-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/comments", commentRoutes);
const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => {
    app.listen(PORT, () =>
      console.log(` API running http://localhost:${PORT}
`)
    );
  })
  .catch((err) => {
    console.error(" Failed to start server", err);
    process.exit(1);
  });
