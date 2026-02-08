import { useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const Payments = ({ user, onPaymentSuccess }) => {
  const [recipientEmail, setRecipientEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  // ✅ Step 4: Transaction PIN state
  const [transactionPin, setTransactionPin] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successReceipt, setSuccessReceipt] = useState(null);

  const handleTransfer = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessReceipt(null);

    // Basic validations
    if (!recipientEmail || Number(amount) <= 0) {
      setError("Invalid details");
      return;
    }

    // ✅ Transaction PIN validation
    if (!transactionPin || transactionPin.length !== 4) {
      setError("Please enter a valid 4-digit Transaction PIN");
      return;
    }

    setLoading(true);

    try {
      // ✅ Send transfer request to backend including transaction PIN
      const res = await axios.post("http://localhost:5000/api/transfer", {
        senderId: user.id,
        recipientEmail,
        amount: Number(amount),
        description,
        transactionPin,
      });

      // ✅ Show success receipt
      setSuccessReceipt({
        recipient: res.data.recipientName || recipientEmail,
        amount: Number(amount),
        balance: res.data.senderBalance ?? 0,
        description: description || "Transfer completed",
        date: new Date().toLocaleString(),
        message: res.data.message || "Payment Sent Successfully!",
      });

      // Clear form after successful transfer
      setRecipientEmail("");
      setAmount("");
      setDescription("");
      setTransactionPin("");

      // Trigger refresh in dashboard if provided
      if (onPaymentSuccess) onPaymentSuccess();

      // Auto-hide success card after 10 seconds
      setTimeout(() => setSuccessReceipt(null), 10000);

    } catch (err) {
      console.error("Transfer error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Transfer failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payments-container">
      <h2 className="payments-title">Payments & Transfers</h2>

      <div className="payments-flex">
        {/* LEFT: Payment Form */}
        <form className="payments-form" onSubmit={handleTransfer}>
          <div className="form-group">
            <label>Recipient Email</label>
            <input
              type="email"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
              placeholder="recipient@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Description (optional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Rent, Grocery"
            />
          </div>

          {/* ✅ Transaction PIN input */}
          <div className="form-group">
            <label>Transaction PIN</label>
            <input
              type="password"
              value={transactionPin}
              onChange={(e) => setTransactionPin(e.target.value)}
              placeholder="****"
              maxLength={4}
              required
            />
          </div>

          <button className="transfer-btn" type="submit" disabled={loading}>
            {loading ? "Processing..." : "Transfer"}
          </button>

          {error && <p className="error-text">{error}</p>}
        </form>

        {/* RIGHT: Success Card */}
        {successReceipt && (
          <div className="success-card">
            <div className="tick-circle"></div>
            <h3>{successReceipt.message}</h3>
            <p><strong>To:</strong> {successReceipt.recipient}</p>
            <p><strong>Amount:</strong> ₹ {successReceipt.amount.toFixed(2)}</p>
            <p><strong>Remaining Balance:</strong> ₹ {successReceipt.balance.toFixed(2)}</p>
            {successReceipt.description && (
              <p><strong>Description:</strong> {successReceipt.description}</p>
            )}
            <p><strong>Date:</strong> {successReceipt.date}</p>
            <p className="success-note">
              Thank you for using our secure banking services! 🚀
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payments;
