import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import { useSelector } from "react-redux";

const CheckoutForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const items = useSelector((state) => state.addtoCart.cart);
    console.log(items)

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) return;

        setLoading(true);

        // 1️⃣ Create Payment Intent on backend
        e.preventDefault();
        const response = await axios.post("http://localhost:8000/api/create-checkout-session", items);
        window.location.href = response.data.url;
        console.log(response.data, "data")
        const clientSecret = response.data.url;

        // 2️⃣ Confirm Payment
        const result = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
            },
        });


        if (result.error) {
            console.error(result.error.message,'error');
            setLoading(false);
        } else {
            if (result.paymentIntent.status === "succeeded") {
                setSuccess(true);
                console.log("Payment successful ✅");
            }
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded-lg shadow">
            <CardElement className="p-2 border rounded-md" />
            <button
                type="submit"
                disabled={!stripe || loading}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
                {loading ? "Processing..." : "Pay Now"}
            </button>
            {success && <p className="text-green-600 mt-4">Payment successful! 🎉</p>}
        </form>
    );
};

export default CheckoutForm;
