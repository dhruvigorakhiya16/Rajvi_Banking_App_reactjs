import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import * as S from "../styles";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ usernameOrEmail: "", password: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user) {
      if (user.email === "rbiadmin@gmail.com") navigate("/admin-dashboard");
      else navigate(`/dashboard/${user.id}`);
    }
  }, [navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.usernameOrEmail) {
      setErrorMsg("Username or Email is required");
      return;
    }

    try {
      const res = await loginUser(form);

      console.log("LOGIN RESPONSE:", res.data); // debug

      /* ✅ FIRST-TIME USER → SET PASSWORD */
      if (res.data.requirePasswordSetup) {
        navigate("/set-password", {
          state: { userId: res.data.userId },
        });
        return;
      }

      /* ✅ NORMAL LOGIN */
      localStorage.setItem("currentUser", JSON.stringify(res.data));
      if (res.data.email === "rbiadmin@gmail.com")
        navigate("/admin-dashboard");
      else navigate(`/dashboard/${res.data.id}`);

    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={S.pageStyle}>
      <div style={S.cardStyle}>
        <h1 style={S.titleStyle}>RESERVE BANK OF INDIA</h1>

        {errorMsg && <p style={S.errorMsg}>{errorMsg}</p>}

        <form onSubmit={handleSubmit}>
          <div style={S.inputBox}>
            <input
              type="text"
              name="usernameOrEmail"
              placeholder="Username or Email"
              value={form.usernameOrEmail}
              onChange={handleChange}
              style={S.inputStyle}
            />
          </div>

          <div style={{ ...S.inputBox, position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              style={S.inputStyle}
            />
            <span
              style={eyeStyle}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit" style={S.buttonStyle}>
            LOGIN
          </button>
        </form>

        <p>
          <span
            style={S.linkStyle}
            onClick={() => navigate("/forgot-password")}
          >
            Forgot Password?
          </span>
        </p>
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

export default Login;
