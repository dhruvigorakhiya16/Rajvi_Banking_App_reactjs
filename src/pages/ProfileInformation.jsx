import { useEffect, useState } from "react";
import "./Dashboard.css";

const ProfileInformation = ({ user }) => {
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    if (!user?.id) return;

    fetch(`http://localhost:5000/api/transactions-last/${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        setBalance(Number(data?.balance_after) || 0);
      })
      .catch(() => setBalance(0));
  }, [user]);

  if (!user) return null;

  return (
    <div className="profile-container">
      <h2 className="profile-title">Profile Information</h2>

      <div className="profile-card">

        <div className="profile-row-inline">
          <span className="profile-label">User ID</span>
          <span className="profile-value">{user.id}</span>
        </div>

        <div className="profile-row-inline">
          <span className="profile-label">Name</span>
          <span className="profile-value">{user.name}</span>
        </div>

        <div className="profile-row-inline">
          <span className="profile-label">Email</span>
          <span className="profile-value">{user.email}</span>
        </div>

        <div className="profile-row-inline">
          <span className="profile-label">Total Balance</span>
          <span className="profile-value">
            ₹ {balance.toFixed(2)}
          </span>
        </div>

      </div>
    </div>
  );
};

export default ProfileInformation;
