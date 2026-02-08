import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const AdminHome = () => {
  const [users, setUsers] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [balance, setBalance] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= FETCH USERS ================= */
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/users"
      );
      setUsers(res.data || []);
    } catch (err) {
      console.error("Fetch users error:", err);
    }
  };

  /* ================= ADD USER ================= */
  const addUser = async () => {
    if (!name || !email) {
      alert("Name and Email are required");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/add-user",
        {
          name: name.trim(),
          email: email.trim(),
          balance: Number(balance) || 0,
        }
      );

      alert(res.data.message);
      setName("");
      setEmail("");
      setBalance("");
      setShowAddForm(false);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add user");
    } finally {
      setLoading(false);
    }
  };

  /* ================= UPDATE USER ================= */
  const updateUser = async (id, updatedData) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/update-user/${id}`,
        updatedData
      );
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  /* ================= DELETE USER ================= */
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/admin/delete-user/${id}`
      );
      fetchUsers();
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <div className="admin-page">
      <h2 className="page-title">👨‍💼 Admin Dashboard</h2>

      <button
        className="deposit-btn"
        style={{ marginBottom: "20px" }}
        onClick={() => setShowAddForm(!showAddForm)}
      >
        {showAddForm ? "❌ Cancel" : "➕ Add User"}
      </button>

      {showAddForm && (
        <div
          className="chart-box"
          style={{ maxWidth: "480px", marginBottom: "40px" }}
        >
          <h3>➕ Add User</h3>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="admin-search"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="admin-search"
          />

          <input
            type="number"
            placeholder="Opening Balance"
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
            className="admin-search"
          />

          <button
            className="deposit-btn"
            onClick={addUser}
            disabled={loading}
          >
            {loading ? "Adding..." : "Add User"}
          </button>
        </div>
      )}

      <h3 style={{ marginBottom: "15px" }}>👥 All Users</h3>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Balance</th>
              <th>Password</th>
              <th>PIN</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>

                  <td>
                    <input
                      value={u.name}
                      className="table-input"
                      onChange={(e) =>
                        setUsers((prev) =>
                          prev.map((x) =>
                            x.id === u.id
                              ? { ...x, name: e.target.value }
                              : x
                          )
                        )
                      }
                      onBlur={(e) =>
                        updateUser(u.id, {
                          name: e.target.value,
                          email: u.email,
                          balance: u.balance,
                        })
                      }
                    />
                  </td>

                  <td>
                    <input
                      value={u.email}
                      className="table-input"
                      onChange={(e) =>
                        setUsers((prev) =>
                          prev.map((x) =>
                            x.id === u.id
                              ? { ...x, email: e.target.value }
                              : x
                          )
                        )
                      }
                      onBlur={(e) =>
                        updateUser(u.id, {
                          name: u.name,
                          email: e.target.value,
                          balance: u.balance,
                        })
                      }
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      value={u.balance}
                      className="table-input"
                      onChange={(e) =>
                        setUsers((prev) =>
                          prev.map((x) =>
                            x.id === u.id
                              ? { ...x, balance: e.target.value }
                              : x
                          )
                        )
                      }
                      onBlur={(e) =>
                        updateUser(u.id, {
                          name: u.name,
                          email: u.email,
                          balance: e.target.value,
                        })
                      }
                    />
                  </td>

                  {/* ✅ ONLY FIXED PART */}
                  <td className={u.password_set ? "pin-yes" : "pin-no"}>
                    {u.password_set ? "Yes" : "No"}
                  </td>

                  <td className={u.pin_set ? "pin-yes" : "pin-no"}>
                    {u.pin_set ? "Yes" : "No"}
                  </td>

                  <td>
                    <button
                      className="withdraw-btn"
                      onClick={() => deleteUser(u.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminHome;
