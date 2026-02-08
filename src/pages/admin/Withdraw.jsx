import { useState, useEffect } from "react";
import axios from "axios";
import "./aDashboard.css";

const Withdraw = () => {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleWithdraw = async (e) => {
    e.preventDefault();

    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/withdraw",
        {
          email,
          amount,
          description,
        }
      );

      setSuccessMsg(res.data.message || "Withdrawal successful!");
      setEmail("");
      setAmount("");
      setDescription("");
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Withdrawal failed");
    }
  };

  /* ✅ Auto hide success message after 10 seconds */
  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => {
        setSuccessMsg("");
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  return (
    <div className="admin-page">
      <div className="withdraw-card">
        <h2>🏧 Admin Withdraw</h2>

        {successMsg && (
          <div className="alert success">{successMsg}</div>
        )}

        {errorMsg && (
          <div className="alert error">{errorMsg}</div>
        )}

        <form onSubmit={handleWithdraw}>
          <div className="input-group">
            <label>User Email</label>
            <input
              type="email"
              placeholder="Enter user email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Amount</label>
            <input
              type="number"
              placeholder="Enter withdraw amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Description</label>
            <input
              type="text"
              placeholder="Withdraw description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button className="withdraw-btn" type="submit">
            Withdraw Money
          </button>
        </form>
      </div>
    </div>
  );
};

export default Withdraw;
