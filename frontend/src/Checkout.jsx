import React, { useState } from "react";
import axios from "axios";

const Checkout = () => {
  const [amount, setAmount] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!amount || !email) return alert("Please fill all fields");

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/payments/initialize", {
        amount,
        email,
        first_name: "Mohamed",
        last_name: "Bashir",
      });

      window.location.href = res.data.checkout_url; // redirect to Chapa
    } catch (error) {
      console.error(error);
      alert("Payment failed, try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "100px auto", textAlign: "center" }}>
      <h2>💳 Pay with Chapa</h2>
      <input
        type="number"
        placeholder="Amount (ETB)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ display: "block", width: "100%", margin: "10px 0", padding: "10px" }}
      />
      <input
        type="email"
        placeholder="Your Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", width: "100%", margin: "10px 0", padding: "10px" }}
      />
      <button
        onClick={handlePayment}
        disabled={loading}
        style={{
          backgroundColor: "#00A859",
          color: "white",
          border: "none",
          padding: "10px 20px",
          cursor: "pointer",
          borderRadius: "6px",
        }}
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
};

export default Checkout;
