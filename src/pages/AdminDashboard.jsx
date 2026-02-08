import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

import AdminHome from "./AdminHome";
import Users from "./admin/Users";
import Deposit from "./admin/Deposit";
import Withdraw from "./admin/Withdraw";
import Transactions from "./admin/Transactions";
import Reports from "./admin/Reports";

const adminMenuItems = [
  "Dashboard",
  "Users",
  "Deposit",
  "Withdraw",
  "Transactions",
  "Reports",
  "Logout",
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const admin = JSON.parse(localStorage.getItem("currentUser"));
    if (!admin || admin.email !== "rbiadmin@gmail.com") {
      navigate("/login");
    }
  }, [navigate]);

  const confirmLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      {/* ===== NAVBAR ===== */}
      <div className="navbar">
        {adminMenuItems.map((item) => (
          <div
            key={item}
            className={`menu-item ${activeMenu === item ? "active" : ""}`}
            onClick={() =>
              item === "Logout"
                ? setShowLogoutModal(true)
                : setActiveMenu(item)
            }
          >
            {item}
          </div>
        ))}
      </div>

      <div className="welcome-section">
        <h2>Welcome Admin – Reserve Bank of India</h2>
      </div>

      <div className="dashboard-content">
        {activeMenu === "Dashboard" && <AdminHome />}
        {activeMenu === "Users" && <Users />}
        {activeMenu === "Deposit" && <Deposit />}
        {activeMenu === "Withdraw" && <Withdraw />}
        {activeMenu === "Transactions" && <Transactions />}
        {activeMenu === "Reports" && <Reports />}
      </div>

      {/* ===== LOGOUT MODAL ===== */}
      {showLogoutModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to logout?</p>

            <div className="modal-actions">
              <button className="yes-btn" onClick={confirmLogout}>
                Yes, Logout
              </button>
              <button
                className="no-btn"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
