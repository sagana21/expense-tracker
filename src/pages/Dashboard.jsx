import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#4CAF50", "#2196F3", "#FF9800", "#F44336", "#9C27B0"];

export default function Dashboard() {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);

  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "Food"
  });

  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");
  const [editIndex, setEditIndex] = useState(null);

  // ✅ LOAD FROM LOCAL STORAGE
  useEffect(() => {
    const saved = localStorage.getItem("expenses");
    if (saved) {
      try {
        setExpenses(JSON.parse(saved));
      } catch {
        setExpenses([]);
      }
    }
  }, []);

  // ✅ SAVE TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });
  };

  // ✅ ADD / UPDATE
  const handleAdd = (e) => {
    e.preventDefault();

    if (!expense.title || !expense.amount) return;

    const newExpense = {
      title: expense.title,
      amount: Number(expense.amount),
      category: expense.category
    };

    if (editIndex !== null) {
      const updated = [...expenses];
      updated[editIndex] = newExpense;
      setExpenses(updated);
      setEditIndex(null);
    } else {
      setExpenses([...expenses, newExpense]);
    }

    setExpense({ title: "", amount: "", category: "Food" });
  };

  // ✅ DELETE
  const handleDelete = (index) => {
    const updated = expenses.filter((_, i) => i !== index);
    setExpenses(updated);
  };

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((item) => item.category === filter);

  // 📊 Chart
  const categoryData = {};
  expenses.forEach((item) => {
    categoryData[item.category] =
      (categoryData[item.category] || 0) + item.amount;
  });

  const chartData = Object.keys(categoryData).map((key) => ({
    name: key,
    value: categoryData[key]
  }));

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode
          ? "linear-gradient(135deg, #1e293b, #334155)"
          : "linear-gradient(135deg, #dbeafe, #e0f2fe)",
        padding: "40px"
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "30px"
        }}
      >
        {/* LEFT */}
        <div style={card(darkMode)}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h1 style={{ fontSize: "32px", fontWeight: "800" }}>
              💰 Expense Tracker
            </h1>

            <div>
              <button onClick={() => setDarkMode(!darkMode)} style={iconBtn}>
                🌙
              </button>

              <button onClick={handleLogout} style={logoutBtn}>
                Logout
              </button>
            </div>
          </div>

          <form onSubmit={handleAdd} style={{ marginTop: "25px" }}>
            <div style={{ display: "flex", gap: "15px" }}>
              <input
                name="title"
                placeholder="Expense Title"
                value={expense.title}
                onChange={handleChange}
                style={input}
              />

              <input
                name="amount"
                placeholder="Amount"
                value={expense.amount}
                onChange={handleChange}
                style={input}
              />
            </div>

            <div style={{ display: "flex", gap: "15px", marginTop: "15px" }}>
              <select
                name="category"
                value={expense.category}
                onChange={handleChange}
                style={input}
              >
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Bills</option>
                <option>Others</option>
              </select>

              <button style={addBtn}>
                {editIndex !== null ? "Update Expense" : "Add Expense"}
              </button>
            </div>
          </form>

          <h2 style={{ marginTop: "30px" }}>Expenses</h2>

          {filteredExpenses.length === 0 ? (
            <p>No expenses yet</p>
          ) : (
            filteredExpenses.map((item, index) => (
              <div key={index} style={listItem(darkMode)}>
                <span style={{ fontSize: "18px" }}>
                  {item.title} - ₹{item.amount} ({item.category})
                </span>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => {
                      setExpense(item);
                      setEditIndex(index);
                    }}
                    style={editBtn}
                  >
                    ✏️
                  </button>

                  <button
                    onClick={() => handleDelete(index)}
                    style={deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT */}
        <div style={card(darkMode)}>
          <h2 style={{ fontSize: "26px", marginBottom: "20px" }}>
            📊 Overview
          </h2>

          <div style={totalBox}>
            ₹{total}
            <div style={{ fontSize: "14px" }}>Total Spend</div>
          </div>

          {chartData.length > 0 && (
            <PieChart width={300} height={300}>
              <Pie data={chartData} dataKey="value" outerRadius={110}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          )}

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ ...input, marginTop: "20px" }}
          >
            <option>All</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Others</option>
          </select>

          <div style={{ marginTop: "20px" }}>
            <Link to="/">⬅ Go Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* STYLES */

const card = (dark) => ({
  padding: "30px",
  borderRadius: "20px",
  backdropFilter: "blur(20px)",
  background: dark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.6)",
  boxShadow: "0 10px 40px rgba(0,0,0,0.15)"
});

const input = {
  flex: 1,
  padding: "14px",
  fontSize: "16px",
  borderRadius: "10px",
  border: "none"
};

const addBtn = {
  flex: 1,
  padding: "14px",
  borderRadius: "10px",
  border: "none",
  background: "linear-gradient(135deg, #22c55e, #16a34a)",
  color: "white",
  fontWeight: "600",
  cursor: "pointer"
};

const listItem = (dark) => ({
  display: "flex",
  justifyContent: "space-between",
  padding: "15px",
  marginTop: "10px",
  borderRadius: "12px",
  background: dark ? "rgba(255,255,255,0.08)" : "#fff"
});

const totalBox = {
  padding: "25px",
  borderRadius: "15px",
  background: "linear-gradient(135deg, #22c55e, #4ade80)",
  color: "white",
  fontSize: "30px",
  fontWeight: "800",
  marginBottom: "20px"
};

const iconBtn = {
  marginRight: "10px",
  padding: "6px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer"
};

const logoutBtn = {
  background: "#ff4d4d",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const deleteBtn = {
  background: "#e53935",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer"
};

const editBtn = {
  background: "#2196F3",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer"
};