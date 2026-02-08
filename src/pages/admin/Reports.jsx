import { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Pie } from "react-chartjs-2";
import "./aDashboard.css";

ChartJS.register(ArcElement, Tooltip, Legend);

const Reports = () => {
  const [creditTotal, setCreditTotal] = useState(0);
  const [debitTotal, setDebitTotal] = useState(0);
  const [topUsers, setTopUsers] = useState([]);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetchTransactions();
    fetchTopUsers();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/transactions-all"
      );

      let credit = 0;
      let debit = 0;

      res.data.forEach((txn) => {
        const type = txn.txn_type?.trim();
        const amount = Number(txn.amount) || 0;

        if (type === "Credit") credit += amount;
        if (type === "Debit") debit += amount;
      });

      setCreditTotal(credit);
      setDebitTotal(debit);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTopUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/report/top-users"
      );
      setTopUsers(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= PIE DATA ================= */
  const pieData = {
    labels: ["Credit", "Debit"],
    datasets: [
      {
        data: [
          creditTotal > 0 ? creditTotal : 0.01,
          debitTotal > 0 ? debitTotal : 0.01
        ],
        backgroundColor: ["#16a34a", "#dc2626"],
        borderColor: "#ffffff",
        borderWidth: 4,
        spacing: 6
      }
    ]
  };

  const pieOptions = {
    cutout: "55%",
    plugins: {
      legend: {
        position: "bottom"
      }
    }
  };

  return (
    <div className="admin-page">
      <h2 className="page-title">📊 Reports Dashboard</h2>

      {/* ================= SIDE BY SIDE LAYOUT ================= */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "flex-start",
          marginBottom: "50px"
        }}
      >
        {/* ================= PIE LEFT ================= */}
        <div className="chart-box">
          <h3 style={{ marginBottom: "20px" }}>
            💳 Credit vs Debit
          </h3>

          <Pie data={pieData} options={pieOptions} />

          <div
            style={{
              textAlign: "center",
              marginTop: "20px"
            }}
          >
            <p
              style={{
                color: "#16a34a",
                fontWeight: "bold"
              }}
            >
              Total Credit: ₹{creditTotal.toLocaleString("en-IN")}
            </p>
            <p
              style={{
                color: "#dc2626",
                fontWeight: "bold"
              }}
            >
              Total Debit: ₹{debitTotal.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        {/* ================= TOP USERS RIGHT ================= */}
        <div className="table-box">
          <h3 style={{ marginBottom: "20px" }}>
            🏆 Top 5 Users by Balance
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px"
            }}
          >
            {topUsers.length > 0 ? (
              topUsers.map((user) => (
                <div
                  key={user.id}
                  style={{
                    background: "#ffffff",
                    padding: "16px",
                    borderRadius: "12px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                    borderLeft: "5px solid #2563eb"
                  }}
                >
                  <h4 style={{ color: "#1e293b" }}>
                    {user.name}
                  </h4>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#64748b"
                    }}
                  >
                    User ID: {user.id}
                  </p>
                  <p
                    style={{
                      fontWeight: "bold",
                      marginTop: "6px"
                    }}
                  >
                    Balance: ₹
                    {Number(user.balance).toLocaleString("en-IN")}
                  </p>
                </div>
              ))
            ) : (
              <p style={{ color: "#64748b" }}>
                No users found
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
