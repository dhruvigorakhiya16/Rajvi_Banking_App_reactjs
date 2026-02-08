import { useEffect, useState } from "react";
import axios from "axios";

const Transactions = ({ userId, refreshKey }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // 🔐 HARD GUARD
    if (userId === undefined || userId === null) {
      setLoading(false);
      return;
    }

    fetchTransactions();
  }, [userId, refreshKey]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `http://localhost:5000/api/transactions/${userId}`
      );

      setTransactions(response.data || []);
    } catch (err) {
      console.error("Transaction fetch error:", err);
      setError("Failed to load transactions");
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading transactions...</p>;

  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  if (transactions.length === 0)
    return <p style={{ textAlign: "center" }}>No transactions found</p>;

  return (
    <div className="transactions-container">
      <h3>Transaction History</h3>

      <table className="transactions-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Balance After</th>
            <th>Description</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((txn) => (
  <tr key={txn.id}>
    <td>{new Date(txn.created_at).toLocaleString()}</td>

    <td
      className={
        txn.txn_type?.toLowerCase() === "debit"
          ? "debit"
          : "credit"
      }
    >
      {txn.txn_type}
    </td>

    <td>₹ {txn.amount}</td>
    <td>₹ {txn.balance_after}</td>
    <td>{txn.description}</td>
  </tr>
))}

        </tbody>
      </table>
    </div>
  );
};

export default Transactions;
