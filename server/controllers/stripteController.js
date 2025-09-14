const stripe = require("stripe")(process.env.STRIPE_PRIVATE_KEY);
const Order = require("../models/product");

const makePayment = async (req, res) => {
  const items = req.body;

  // Calculate total
  const totalAmount = items.reduce((acc, item) => acc + item.price * item.qnty, 0);

  try {
    // 1️⃣ Create Order in DB (pending)
    const newOrder = await Order.create({
      items,
      amount: totalAmount,
      status: "pending",
    });

    // 2️⃣ Create Stripe Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: items.map((item) => ({
        price_data: {
          currency: "inr", // ✅ Stripe requires lowercase
          product_data: { name: item.productname },
          unit_amount: item.price * 100, // Stripe expects in paise
        },
        quantity: item.qnty,
      })),
      success_url: `${process.env.CLIENT_URL}/success`,
      cancel_url: `${process.env.CLIENT_URL}/cancel`,
    });

    // 3️⃣ Save Stripe session ID in DB
    newOrder.stripeSessionId = session.id;
    newOrder.status = 'success';
    await newOrder.save();

    res.json({ url: session.url });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
};

module.exports = { makePayment };
