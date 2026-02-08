import { useState, useEffect } from "react";
import axios from "axios";
import "./aDashboard.css"; 

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/transactions-all");
      setTransactions(res.data);
    } catch (err) {
      console.error("Fetch transactions error:", err);
    }
  };

  const filteredTransactions = transactions.filter((t) => {
    // Search by description, type, or user name
    const searchMatch =
      (t.description || "").toLowerCase().includes(search.toLowerCase()) ||
      (t.txn_type || "").toLowerCase().includes(search.toLowerCase()) ||
      (t.user_name || "").toLowerCase().includes(search.toLowerCase());

    // Date Logic (Handling the T23:59:59 ensures the selected "To" date is inclusive)
    const txDate = new Date(t.created_at);
    const dateMatch =
      (!fromDate || txDate >= new Date(fromDate)) &&
      (!toDate || txDate <= new Date(toDate + "T23:59:59"));

    return searchMatch && dateMatch;
  });

  const exportToPDF = () => {
    const printContent = document.getElementById("transactions-table");
    if (!printContent) return;

    const newWindow = window.open("", "_blank");
    newWindow.document.write(`
      <html>
        <head>
          <title>Admin Transactions Report</title>
          <style>
            table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; }
            th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            th { background-color: #1d4ed8; color: white; }
            h2 { font-family: Arial, sans-serif; color: #1e293b; }
          </style>
        </head>
        <body>
          <h2>Bank Transaction History - Admin Panel</h2>
          ${printContent.outerHTML}
        </body>
      </html>
    `);
    newWindow.document.close();
    newWindow.print();
  };

  return (
    <div className="transactions-wrapper">
      <h2>📄 Transactions</h2>

      {/* Using your .transactions-filters class from CSS */}
      <div className="transactions-filters">
        <input
          type="text"
          placeholder="Search name, type or description..."
          className="admin-search" // Using your search class
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
        <button className="btn-export" onClick={exportToPDF}>Export PDF</button>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table" id="transactions-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>User Name</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Balance After</th>
              <th>Description</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td><strong>{t.user_name}</strong></td>
                  {/* Logic to apply txn-credit or txn-debit based on type */}
                  <td className={t.txn_type.toLowerCase() === 'deposit' ? 'txn-credit' : 'txn-debit'}>
                    {t.txn_type.toUpperCase()}
                  </td>
                  <td className={t.txn_type.toLowerCase() === 'deposit' ? 'txn-credit' : 'txn-debit'}>
                    ₹ {Number(t.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                 <td>₹ {Number(t.balance_after ?? 0).toLocaleString("en-IN", {minimumFractionDigits: 2})}</td>

                  <td>{t.description?.trim() || "-"}</td>
                  <td>{new Date(t.created_at).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "30px", color: "#64748b" }}>
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;