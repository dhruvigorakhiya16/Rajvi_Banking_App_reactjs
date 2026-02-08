import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { setPassword } from "../services/api";
import * as S from "../styles";

const SetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const userId = location.state?.userId;

  const [password, setPwd] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!password || !confirm) {
      setError("All fields required");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    try {
      await setPassword({ userId, password });
      alert("Password set successfully");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to set password");
    }
  };

  return (
    <div style={S.pageStyle}>
      <div style={S.cardStyle}>
        <h2 style={S.titleStyle}>Set Your Password</h2>
        {error && <p style={S.errorMsg}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div style={{ ...S.inputBox, position: "relative" }}>
            <input
              type={showPwd ? "text" : "password"}
              placeholder="New Password"
              value={password}
              onChange={(e) => setPwd(e.target.value)}
              style={S.inputStyle}
            />
            <span
              style={eyeStyle}
              onClick={() => setShowPwd(!showPwd)}
            >
              {showPwd ? "🙈" : "👁️"}
            </span>
          </div>

          <div style={{ ...S.inputBox, position: "relative" }}>
            <input
              type={showPwd ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              style={S.inputStyle}
            />
          </div>

          <button style={S.buttonStyle}>SET PASSWORD</button>
        </form>
      </div>
    </div>
  );
};

const eyeStyle = {
  position: "absolute",
  right: 10,
  top: "50%",
  transform: "translateY(-50%)",
  cursor: "pointer",
  fontSize: 16,
  color: "#1e3c72",
};

export default SetPassword;
