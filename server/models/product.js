const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  items: [
    {
      productname: String,
      price: Number,
      productimage: String,
      qnty: Number,
    },
  ],
  amount: Number, // total amount in INR
  status: { type: String, default: "pending" }, // pending | paid | failed
  stripeSessionId: String, // keep track of stripe session
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.Order || mongoose.model("Order", orderSchema);
