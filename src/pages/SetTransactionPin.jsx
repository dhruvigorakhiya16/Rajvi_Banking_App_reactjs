import { useState, useEffect } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // eye icon
import "./Dashboard.css";

const SetTransactionPin = ({ user, setPinSet }) => {
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showPin, setShowPin] = useState(false); // toggle PIN visibility

  // Check if PIN is already set
  useEffect(() => {
    const checkPin = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/users/${user.id}`);
        if (res.data.transaction_pin) {
          setPinSet(true); // informs Dashboard that PIN exists
          
        }
      } catch (err) {
        console.error(err);
      }
    };
    checkPin();
  }, [user.id, setPinSet]);

  const handleSetPin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (pin.length !== 4 || confirmPin.length !== 4) {
      setError("PIN must be 4 digits");
      return;
    }

    if (pin !== confirmPin) {
      setError("PINs do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/set-transaction-pin", {
        userId: user.id,
        pin,
      });

      setMessage(res.data.message);
      setPin("");
      setConfirmPin("");
      setPinSet(true); // PIN set successfully
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to set PIN");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="set-pin-container" style={{ maxWidth: "450px", margin: "20px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px", background: "#f9f9f9", boxShadow: "0px 4px 8px rgba(0,0,0,0.1)" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Set Transaction PIN</h2>

      <form onSubmit={handleSetPin}>
        <div className="form-group" style={{ position: "relative" }}>
          <label>Enter 4-digit PIN</label>
          <input
            type={showPin ? "text" : "password"}
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="****"
            required
            style={{ paddingRight: "35px" }}
          />
          <span
            style={{ position: "absolute", right: "10px", top: "38px", cursor: "pointer" }}
            onClick={() => setShowPin(!showPin)}
          >
            {showPin ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <div className="form-group" style={{ position: "relative" }}>
          <label>Confirm PIN</label>
          <input
            type={showPin ? "text" : "password"}
            maxLength={4}
            value={confirmPin}
            onChange={(e) => setConfirmPin(e.target.value)}
            placeholder="****"
            required
            style={{ paddingRight: "35px" }}
          />
          <span
            style={{ position: "absolute", right: "10px", top: "38px", cursor: "pointer" }}
            onClick={() => setShowPin(!showPin)}
          >
            {showPin ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="submit" disabled={loading} style={{ width: "100%", padding: "10px", marginTop: "15px", background: "#007bff", color: "white", border: "none", borderRadius: "5px" }}>
          {loading ? "Setting PIN..." : "Set PIN"}
        </button>

        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        {message && <p style={{ color: "green", marginTop: "10px" }}>{message}</p>}
      </form>
    </div>
  );
};

export default SetTransactionPin;
