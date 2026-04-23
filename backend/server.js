import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";
import cors from "cors";
import itemRoutes from "./routes/itemRoutes.js"; // ✅ ADD

dns.setServers(["1.1.1.1","8.8.8.8"]);

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ADD THIS
app.use("/api/items", itemRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

app.listen(8080, () => {
  console.log("Server running on port 8080");
});