import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

// ✅ Initialize Payment
export const initializePayment = async (req, res) => {
  try {
    const { amount, email, first_name, last_name } = req.body;
    const tx_ref = "tx-" + Date.now(); // unique transaction reference

    const response = await axios.post(
      "https://api.chapa.co/v1/transaction/initialize",
      {
        amount,
        currency: "ETB",
        email,
        first_name,
        last_name,
        tx_ref,
        callback_url: "http://localhost:3000/payment-success", // frontend success page
        customization: {
          title: "MERN Pay", // ✅ very short, safe
          description: "Test payment",
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
        },
      }
    );

    res.status(200).json({
      checkout_url: response.data.data.checkout_url,
      tx_ref,
    });
  } catch (error) {
    console.error("Error initializing payment:", error.response?.data || error.message);
    res.status(500).json({ error: "Payment initialization failed" });
  }
};

// ✅ Verify Payment
export const verifyPayment = async (req, res) => {
  try {
    const { tx_ref } = req.params;

    const response = await axios.get(
      `https://api.chapa.co/v1/transaction/verify/${tx_ref}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
        },
      }
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error("Verification error:", error.response?.data || error.message);
    res.status(500).json({ error: "Payment verification failed" });
  }
};
