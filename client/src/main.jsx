import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './redux/store';
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
const stripePromise = loadStripe("pk_test_51S7BMgRyZCzaMYbrX7ctfk9r8Ct9G4bmWsmrolr3BIabTI8qbfE3tTHX6Euik9WlkwWGm7w24yhBYNgVz4bodIaK00zd9ghtVx");

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <Elements stripe={stripePromise}>
      <App />
    </Elements>
  </Provider>,
)
