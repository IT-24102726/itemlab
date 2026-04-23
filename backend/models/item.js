import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  quantity: Number,
  category: String
});

export default mongoose.model("Item", itemSchema);