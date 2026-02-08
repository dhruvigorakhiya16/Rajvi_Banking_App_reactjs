import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import db from "./db.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

/* ===== TEST ===== */
app.get("/test", (req, res) => res.send("Server working"));

/* ===== GET USER INFO (with balance!) ===== */
app.get("/api/users/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query(
      "SELECT id, name, email, balance, transaction_pin FROM users1 WHERE id = ?",
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("USER FETCH ERROR:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/* ===== LOGIN ===== */
/* ===== LOGIN ===== */
/* ===== LOGIN (FINAL FIX) ===== */
app.post("/api/login", async (req, res) => {
  console.log("🔥 LOGIN API HIT");

  const { usernameOrEmail, password } = req.body;

  if (!usernameOrEmail) {
    return res.status(400).json({ message: "Username/email required" });
  }

  // Admin login
  if (usernameOrEmail === "rbiadmin@gmail.com" && password === "123rbi") {
    return res.status(200).json({
      role: "admin",
      email: "rbiadmin@gmail.com",
      name: "RBI Admin"
    });
  }

  try {
    const [users] = await db.query(
      "SELECT * FROM users1 WHERE LOWER(email)=LOWER(?) OR LOWER(name)=LOWER(?)",
      [usernameOrEmail, usernameOrEmail]
    );

    if (!users.length) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = users[0];

    /* ✅ FIRST LOGIN → SET PASSWORD */
    if (!user.password) {
      return res.status(200).json({
        requirePasswordSetup: true,
        userId: user.id
      });
    }

    if (!password) {
      return res.status(400).json({ message: "Password required" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    res.status(200).json({
      id: user.id,
      name: user.name,
      email: user.email,
      balance: user.balance
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});


/* ===== SET PASSWORD ===== */
app.post("/api/set-password", async (req, res) => {
  const { userId, password } = req.body;

  if (!userId || !password) return res.status(400).json({ message: "Missing data" });

  try {
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      "UPDATE users1 SET password=? WHERE id=?",
      [hashed, userId]
    );

    if (result.affectedRows === 0) return res.status(404).json({ message: "User not found" });

    res.json({ message: "Password set successfully" });
  } catch (err) {
    console.error("Set password error:", err);
    res.status(500).json({ message: "Failed to set password" });
  }
});





/* ================= RESET PASSWORD ================= */
app.post("/api/reset-password", async (req, res) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const [users] = await db.query(
      "SELECT id FROM users1 WHERE LOWER(email) = LOWER(?)",
      [email]
    );

    if (!users.length) {
      return res.status(400).json({ message: "User not found" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    await db.query(
      "UPDATE users1 SET password = ? WHERE id = ?",
      [hashed, users[0].id]
    );

    res.json({ message: "Password reset successful" });
  } catch (err) {
    console.error("RESET PASSWORD ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});


/* ================= SET TRANSACTION PIN (ONE TIME) ================= */
app.post("/api/set-transaction-pin", async (req, res) => {
  const { userId, pin } = req.body;

  if (!userId || !pin || pin.length !== 4) {
    return res.status(400).json({ message: "PIN must be 4 digits" });
  }

  try {
    const [rows] = await db.query(
      "SELECT transaction_pin FROM users1 WHERE id = ?",
      [userId]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "User not found" });
    }

    if (rows[0].transaction_pin) {
      return res.status(400).json({ message: "Transaction PIN already set" });
    }

    const hashedPin = await bcrypt.hash(pin, 10);

    await db.query(
      "UPDATE users1 SET transaction_pin=? WHERE id=?",
      [hashedPin, userId]
    );

    res.json({ message: "Transaction PIN set successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= TRANSACTIONS ================= */
app.get("/api/transactions/:userId", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM transactions1 WHERE user_id = ? ORDER BY created_at DESC",
      [req.params.userId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
});

app.get("/api/transactions/:userId/:year/:month", async (req, res) => {
  const { userId, year, month } = req.params;

  try {
    const [rows] = await db.query(
      `
      SELECT *
      FROM transactions1
      WHERE user_id = ?
      AND YEAR(created_at) = ?
      AND MONTH(created_at) = ?
      ORDER BY created_at DESC
      `,
      [userId, year, month]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});

/* ================= LAST TRANSACTION ================= */
app.get("/api/transactions-last/:userId", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM transactions1 WHERE user_id=? ORDER BY id DESC LIMIT 1",
      [req.params.userId]
    );

    res.json(rows[0] || {});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch last transaction" });
  }
});

/* ================= TRANSFER WITH PIN ================= */
app.post("/api/transfer", async (req, res) => {
  const { senderId, recipientEmail, amount, description, transactionPin } = req.body;

  if (!transactionPin) {
    return res.status(400).json({ message: "Transaction PIN is required" });
  }

  let conn;
  try {
    conn = await db.getConnection();
    await conn.beginTransaction();

    // Fetch sender
    const [senderRows] = await conn.query(
      "SELECT id, balance, transaction_pin FROM users1 WHERE id=?",
      [senderId]
    );

    if (!senderRows.length) {
      throw new Error("Sender not found");
    }

    const sender = senderRows[0];

    if (!sender.transaction_pin) {
      throw new Error("Please set transaction PIN first");
    }

    const isPinCorrect = await bcrypt.compare(transactionPin, sender.transaction_pin);
    if (!isPinCorrect) {
      throw new Error("Transaction PIN is incorrect");
    }

    // Fetch recipient
    const [recipientRows] = await conn.query(
      "SELECT * FROM users1 WHERE email=?",
      [recipientEmail]
    );

    if (!recipientRows.length) {
      throw new Error("Recipient not found");
    }

    const recipient = recipientRows[0];

    if (sender.id === recipient.id) {
      throw new Error("Cannot transfer to self");
    }

    if (sender.balance < amount) {
      throw new Error("Insufficient balance");
    }

    const newSenderBalance = sender.balance - amount;
    const newRecipientBalance = recipient.balance + amount;

    await conn.query(
      "UPDATE users1 SET balance=? WHERE id=?",
      [newSenderBalance, sender.id]
    );

    await conn.query(
      "UPDATE users1 SET balance=? WHERE id=?",
      [newRecipientBalance, recipient.id]
    );

    await conn.query(
      "INSERT INTO transactions1 (user_id, txn_type, amount, balance_after, description, created_at) VALUES (?, 'debit', ?, ?, ?, NOW())",
      [sender.id, amount, newSenderBalance, description || `Transfer to ${recipient.name}`]
    );

    await conn.query(
      "INSERT INTO transactions1 (user_id, txn_type, amount, balance_after, description, created_at) VALUES (?, 'credit', ?, ?, ?, NOW())",
      [recipient.id, amount, newRecipientBalance, description || `Received from ${sender.name}`]
    );

    await conn.commit();
    conn.release();

    res.json({
      message: "Transfer successful",
      senderBalance: newSenderBalance,
      recipientName: recipient.name,
    });

  } catch (err) {
    if (conn) await conn.rollback();
    if (conn) conn.release();
    console.error(err);
    res.status(400).json({ message: err.message });
  }
});

/* ===== GET ALL USERS (ADMIN) ===== */
// Get all users
/* ================= GET ALL USERS ================= */
app.get("/api/users", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, email, balance, transaction_pin, created_at FROM users1 ORDER BY id ASC"
    );
    console.log("Fetched users:", rows); // ✅ LOG RESULT
    res.json(rows);
  } catch (err) {
    console.error("Users fetch error:", err); // ✅ LOG ERROR
    res.status(500).json({ message: "Failed to fetch users", error: err.message });
  }
});
/*admin deposit*/
app.post("/api/admin/deposit", async (req, res) => {
  const { email, amount, description } = req.body;

  if (!email || !amount || amount <= 0) {
    return res.status(400).json({ message: "Invalid input" });
  }

  try {
    // 1️⃣ Find user
    const [users] = await db.query(
      "SELECT id, balance FROM users1 WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = users[0];
    const depositAmount = Number(amount);
    const newBalance = Number(user.balance) + depositAmount;

    // 2️⃣ Update balance
    await db.query(
      "UPDATE users1 SET balance = ? WHERE id = ?",
      [newBalance, user.id]
    );

    // 3️⃣ Insert transaction (FIXED)
    await db.query(
      `INSERT INTO transactions1
       (user_id, txn_type, amount, balance_after, description, created_at)
       VALUES (?, 'Credit', ?, ?, ?, NOW())`,
      [
        user.id,
        depositAmount,
        newBalance,
        description || "Admin deposit"
      ]
    );

    res.json({
      message: "Deposit successful",
      balance: newBalance
    });

  } catch (err) {
    console.error("DEPOSIT ERROR:", err);
    res.status(500).json({ message: "Deposit failed" });
  }
});
/*admin withdraw*/
app.post("/api/admin/withdraw", async (req, res) => {
  const { email, amount, description } = req.body;

  if (!email || !amount || amount <= 0) {
    return res.status(400).json({ message: "Invalid input" });
  }

  try {
    await db.query("START TRANSACTION");

    const [users] = await db.query(
      "SELECT id, balance FROM users1 WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      await db.query("ROLLBACK");
      return res.status(404).json({ message: "User not found" });
    }

    const user = users[0];

    if (Number(user.balance) < Number(amount)) {
      await db.query("ROLLBACK");
      return res.status(400).json({ message: "Insufficient balance" });
    }

    const newBalance = Number(user.balance) - Number(amount);

    await db.query(
      "UPDATE users1 SET balance = ? WHERE id = ?",
      [newBalance, user.id]
    );

    await db.query(
      `INSERT INTO transactions1
       (user_id, txn_type, amount, balance_after, description, created_at)
       VALUES (?, 'Debit', ?, ?, ?, NOW())`,
      [user.id, amount, newBalance, description || "Admin Withdraw"]
    );

    await db.query("COMMIT");

    res.json({
      message: "Withdrawal successful",
      balance: newBalance,
    });

  } catch (err) {
    await db.query("ROLLBACK");
    console.error("WITHDRAW ERROR:", err);
    res.status(500).json({ message: "Withdrawal failed", error: err.message });
  }
});
/* ================= ADMIN - ALL TRANSACTIONS ================= */
/* ================= ADMIN - ALL TRANSACTIONS ================= */
app.get("/api/transactions-all", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        t.id,
        t.user_id,
        u.name AS user_name,
        t.txn_type,
        t.amount,
        t.balance_after,      -- ✅ REAL balance after txn
        t.description,        -- ✅ REAL description
        t.created_at
      FROM transactions1 t
      INNER JOIN users1 u ON u.id = t.user_id
      ORDER BY t.created_at DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error("Transactions error:", err);
    res.status(500).json({ message: "Failed to fetch transactions" });
  }
});


/* ================= REPORTS ================= */

/* 🔝 Top Users by Balance */
app.get("/api/report/top-users", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id,
        name,
        COALESCE(balance, 0) AS balance
      FROM users1
      ORDER BY balance DESC
      LIMIT 5
    `);

    res.json(rows);
  } catch (err) {
    console.error("Top users error:", err);
    res.status(500).json([]);
  }
});

/*api report debit-credit*/
app.get("/api/report/credit-debit", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT txn_type, SUM(amount) as total
      FROM transactions1
      GROUP BY txn_type
    `);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch chart data" });
  }
});

/*ADMINHOME*/
/* ================= ADMIN ADD USER ================= */
app.post("/api/admin/add-user", async (req, res) => {
  const { name, email, balance } = req.body;

  console.log("ADD USER PAYLOAD:", req.body); // 🔴 IMPORTANT

  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email required" });
  }

  try {
    const [exist] = await db.query(
      "SELECT id FROM users1 WHERE email = ?",
      [email]
    );

    if (exist.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    await db.query(
      "INSERT INTO users1 (name, email, balance) VALUES (?, ?, ?)",
      [name, email, balance || 0.00]
    );

    res.json({ message: "User created successfully" });
  } catch (err) {
    console.error("ADD USER ERROR:", err);
    res.status(500).json({ message: "Failed to add user" });
  }
});



/* ================= ADMIN VIEW USERS ================= */
app.get("/api/admin/users", async (req, res) => {
  try {
    const [users] = await db.query(`
      SELECT 
        id,
        name,
        email,
        balance,
        password IS NOT NULL AS password_set,
        transaction_pin IS NOT NULL AS pin_set,
        created_at
      FROM users1
      ORDER BY id ASC
    `);

    res.json(users);
  } catch (err) {
    console.error("FETCH USERS ERROR:", err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

/* ================= ADMIN DELETE USER ================= */
app.delete("/api/admin/delete-user/:id", async (req, res) => {
  try {
    await db.query(
      "DELETE FROM users1 WHERE id = ?",
      [req.params.id]
    );

    res.json({ message: "User deleted" });
  } catch (err) {
    console.error("DELETE USER ERROR:", err);
    res.status(500).json({ message: "Delete failed" });
  }
});

/* ================= ADMIN UPDATE USER ================= */
app.put("/api/admin/update-user/:id", async (req, res) => {
  const { name, email, balance } = req.body;
  const { id } = req.params;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email required" });
  }

  try {
    // Email uniqueness check
    const [exist] = await db.query(
      "SELECT id FROM users1 WHERE email = ? AND id != ?",
      [email, id]
    );

    if (exist.length > 0) {
      return res.status(400).json({ message: "Email already in use" });
    }

    await db.query(
      "UPDATE users1 SET name = ?, email = ?, balance = ? WHERE id = ?",
      [name, email, balance, id]
    );

    res.json({ message: "User updated successfully" });
  } catch (err) {
    console.error("UPDATE USER ERROR:", err);
    res.status(500).json({ message: "Failed to update user" });
  }
});


/* ===== SERVER ===== */
app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});
