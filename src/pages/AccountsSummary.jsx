import { useEffect, useState } from "react";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const AccountsSummary = ({ user, refreshKey }) => {
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showPassbook, setShowPassbook] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year] = useState(new Date().getFullYear());

  useEffect(() => {
    if (!user?.id) return;
    fetchLatestBalance();
  }, [user, refreshKey]);

  const fetchLatestBalance = async () => {
    try {
      // 1️⃣ Fetch from user table first
      const resUser = await fetch(`http://localhost:5000/api/users/${user.id}`);
      const userData = await resUser.json();

      if (userData?.balance !== undefined) {
        setBalance(Number(userData.balance));
      } else {
        setBalance(0);
      }

      // 2️⃣ Optionally override with last transaction
      const resTxn = await fetch(`http://localhost:5000/api/transactions-last/${user.id}`);
      const lastTxn = await resTxn.json();
      if (lastTxn?.balance_after !== undefined) {
        setBalance(Number(lastTxn.balance_after));
      }

    } catch (err) {
      console.error(err);
      setError("Unable to fetch account balance");
      setBalance(0);
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactions = async (selectedMonth) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/transactions/${user.id}/${year}/${selectedMonth}`
      );
      const data = await res.json();
      setTransactions(data || []);
    } catch {
      setTransactions([]);
    }
  };

  const openPassbook = () => {
    setShowPassbook(true);
    fetchTransactions(month);
  };

  if (loading) return <p>Loading account summary...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="accounts-layout">
      <div className="balance-card">
        <h3>Savings Account Balance</h3>
        <p style={{ fontSize: "26px", fontWeight: "bold" }}>
          ₹ {balance.toFixed(2)}
        </p>
        <button className="passbook-btn" onClick={openPassbook}>
          📘 View e-Passbook
        </button>
      </div>

      {showPassbook && (
        <div className="passbook">
          <div className="print-header">
            <h1>Reserve Bank of India</h1>
            <p><strong>Account Holder:</strong> {user.name}</p>
            <p><strong>User ID:</strong> {user.id}</p>
            <p>
              <strong>Statement Period:</strong> {months[month - 1]} {year}
            </p>
            <hr />
          </div>

          <div className="passbook-topbar">
            <h2>e-Passbook</h2>
            <button className="print-small-btn" onClick={() => window.print()} title="Print e-Passbook">
              🖨 Print
            </button>
          </div>

          <div className="filter">
            <select
              value={month}
              onChange={(e) => {
                const selectedMonth = Number(e.target.value);
                setMonth(selectedMonth);
                fetchTransactions(selectedMonth);
              }}
            >
              {months.map((m, index) => (
                <option key={index} value={index + 1}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <table className="passbook-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Balance</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No transactions for this month
                  </td>
                </tr>
              ) : (
                transactions.map((txn) => (
                  <tr key={txn.id}>
                    <td>{new Date(txn.created_at).toLocaleDateString()}</td>
                    <td className={txn.txn_type === "debit" ? "debit" : "credit"}>
                      {txn.txn_type}
                    </td>
                    <td>₹ {txn.amount}</td>
                    <td>₹ {txn.balance_after}</td>
                    <td>{txn.description}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AccountsSummary;
