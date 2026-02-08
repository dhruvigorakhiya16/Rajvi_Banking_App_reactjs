import { useState, useEffect } from "react";
import axios from "axios";

const Deposit = () => {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleDeposit = async (e) => {
    e.preventDefault();

    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await axios.post("http://localhost:5000/api/admin/deposit", {
        email,
        amount,
        description,
      });

      setSuccessMsg(res.data.message || "Deposit successful!");
      setEmail("");
      setAmount("");
      setDescription("");
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Deposit failed");
    }
  };

  /* ✅ Auto hide success msg after 10 sec */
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
      <div className="deposit-card">
        <h2>💰 Admin Deposit</h2>

        {successMsg && (
          <div className="alert success">{successMsg}</div>
        )}

        {errorMsg && (
          <div className="alert error">{errorMsg}</div>
        )}

        <form onSubmit={handleDeposit}>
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
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Description</label>
            <input
              type="text"
              placeholder="Deposit description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button className="deposit-btn" type="submit">
            Deposit Money
          </button>
        </form>
      </div>
    </div>
  );
};

export default Deposit;
