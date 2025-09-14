const express = require("express")
const router = express.Router()
const {makePayment} = require("../controllers/stripteController")

router.post("/create-checkout-session", makePayment)

module.exports = router;