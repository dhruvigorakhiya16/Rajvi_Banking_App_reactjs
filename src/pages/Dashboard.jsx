import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Transactions from "./Transactions";
import Payments from "./Payments";
import AccountsSummary from "./AccountsSummary";
import Cards from "./Cards";
import ProfileInformation from "./ProfileInformation"; 
import SupportHelp from "./SupportHelp";
import SetTransactionPin from "./SetTransactionPin";
import "./Dashboard.css";

const menuItems = [
  "Accounts Summary",
  "Transactions",
  "Payments & Transfers",
  "Cards",
  "Profile Information",
  "Support & Help",
  "Set Transaction PIN"
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeMenu, setActiveMenu] = useState("Accounts Summary");
  const [refreshKey, setRefreshKey] = useState(0);
  const [pinSet, setPinSet] = useState(false);

  // Load current user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!storedUser) {
      navigate("/login");
      return;
    }
    setUser(storedUser);
  }, [navigate]);

  // Fetch latest user info including balance & PIN
  useEffect(() => {
    if (!user?.id) return;

    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/${user.id}`);
        const data = await res.json();

        // ✅ update user state
        setUser(data);
        // ✅ update localStorage so future reloads have latest balance
        localStorage.setItem("currentUser", JSON.stringify(data));

        // ✅ update PIN status
        setPinSet(!!data.transaction_pin);
      } catch (err) {
        console.error("Failed to fetch user data:", err);
      }
    };

    fetchUser();
  }, [user?.id, refreshKey]); // refresh after any transaction

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  if (!user) return <p>Loading dashboard...</p>;

  return (
    <div className="dashboard-container">
      {/* NAVBAR */}
      <div className="navbar">
        {menuItems.map((item) => (
          <div
            key={item}
            className={`menu-item ${activeMenu === item ? "active" : ""}`}
            onClick={() => setActiveMenu(item)}
          >
            {item}
            {item === "Set Transaction PIN" && !pinSet && (
              <span className="pin-badge">!</span>
            )}
          </div>
        ))}
      </div>

      {/* WELCOME */}
      <div className="welcome-section">
        <h2>Welcome, {user.name} to RBI</h2>
        <h3>Balance: ₹{Number(user.balance || 0).toFixed(2)}</h3> {/* ✅ show latest balance */}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* CONTENT */}
      <div className="dashboard-content">
        {activeMenu === "Accounts Summary" && (
          <AccountsSummary user={user} refreshKey={refreshKey} />
        )}
        {activeMenu === "Transactions" && (
          <Transactions userId={user.id} refreshKey={refreshKey} />
        )}
        {activeMenu === "Payments & Transfers" && (
          <Payments
            user={user}
            onPaymentSuccess={() => setRefreshKey(prev => prev + 1)}
          />
        )}
        {activeMenu === "Cards" && (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Cards user={user} />
          </div>
        )}
        {activeMenu === "Profile Information" && (
          <ProfileInformation user={user} />
        )}
        {activeMenu === "Support & Help" && <SupportHelp />}
        {activeMenu === "Set Transaction PIN" && (
          <SetTransactionPin user={user} setPinSet={setPinSet} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
