import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { resetPassword } from "../services/api";
import * as S from "../styles";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    newPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [msg, setMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErrorMsg("");

    if (!form.email || !form.newPassword) {
      setErrorMsg("All fields are required");
      return;
    }

    try {
      const res = await resetPassword({
      email: form.email,
      newPassword: form.newPassword
    })
      setMsg(res.data.message || "Password reset successfully");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div style={S.pageStyle}>
      <div style={S.cardStyle}>
        <h1 style={S.titleStyle}>RESET PASSWORD</h1>

        {errorMsg && <p style={S.errorMsg}>{errorMsg}</p>}
        {msg && <p style={{ color: "green", textAlign: "center" }}>{msg}</p>}

        <form onSubmit={handleSubmit}>
          <div style={S.inputBox}>
            <input
              type="email"
              name="email"
              placeholder="Registered Email"
              value={form.email}
              onChange={handleChange}
              style={S.inputStyle}
            />
          </div>

          {/* Password with Eye Icon */}
          <div style={{ ...S.inputBox, position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              name="newPassword"
              placeholder="New Password"
              value={form.newPassword}
              onChange={handleChange}
              style={S.inputStyle}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                fontSize: "18px",
                userSelect: "none",
              }}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit" style={S.buttonStyle}>
            RESET PASSWORD
          </button>
        </form>

        <p>
          <span
            style={S.linkStyle}
            onClick={() => navigate("/login")}
          >
            Back to Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
