import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={container}>
      <div style={wrapper}>

        {/* LEFT SECTION */}
        <div style={left}>
          <h1 style={heading}>
            💰 Smart Expense Tracker <br />
            <span style={gradientText}>Manage Money Effortlessly</span>
          </h1>

          <p style={subText}>
            Take full control of your finances with powerful tracking,
            real-time insights, and beautiful analytics — all in one place.
          </p>

          <div style={btnRow}>
            <Link to="/login">
              <button style={btnPrimary}>Get Started</button>
            </Link>

            <Link to="/signup">
              <button style={btnOutline}>Create Account</button>
            </Link>

            <Link to="/dashboard">
              <button style={btnDark}>Dashboard</button>
            </Link>
          </div>
        </div>

        {/* RIGHT PREMIUM CARD */}
        <div style={right}>
          <div style={card}>

            <h2 style={cardTitle}>📊 Live Preview</h2>

            {/* FEATURE GRID */}
            <div style={grid}>
              <div style={feature}>💸 Track Expenses</div>
              <div style={feature}>📂 Categories</div>
              <div style={feature}>📊 Insights</div>
              <div style={feature}>⚡ Real-time</div>
            </div>

            {/* TOTAL BOX */}
            <div style={totalBox}>
              ₹3,250 <span style={{ fontSize: "14px" }}>this month</span>
            </div>

            <Link to="/dashboard">
              <button style={btnBig}>Go to Dashboard →</button>
            </Link>

          </div>
        </div>

      </div>
    </div>
  );
}

/* 🔥 STYLES */

const container = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #dbeafe, #e0f2fe)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "40px"
};

const wrapper = {
  width: "100%",
  maxWidth: "1400px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "80px",
  flexWrap: "wrap"
};

const left = {
  flex: 1,
  minWidth: "320px"
};

const right = {
  flex: 1,
  display: "flex",
  justifyContent: "center"
};

const heading = {
  fontSize: "64px",
  fontWeight: "900",
  lineHeight: "1.1",
  marginBottom: "20px"
};

const gradientText = {
  background: "linear-gradient(90deg, #2563eb, #22c55e)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
};

const subText = {
  fontSize: "22px",
  fontWeight: "500",
  color: "#374151",
  marginBottom: "40px",
  maxWidth: "550px",
  lineHeight: "1.6"
};

const btnRow = {
  display: "flex",
  gap: "15px",
  flexWrap: "wrap"
};

/* BUTTONS */
const btnPrimary = {
  padding: "16px 28px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(135deg, #22c55e, #16a34a)",
  color: "white",
  fontSize: "17px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "0.3s"
};

const btnOutline = {
  padding: "16px 28px",
  borderRadius: "12px",
  border: "2px solid #2563eb",
  background: "transparent",
  color: "#2563eb",
  fontSize: "17px",
  fontWeight: "600",
  cursor: "pointer"
};

const btnDark = {
  padding: "16px 28px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(135deg, #111, #000)",
  color: "white",
  fontSize: "17px",
  fontWeight: "600",
  cursor: "pointer"
};

/* CARD */
const card = {
  width: "100%",
  maxWidth: "500px",
  padding: "40px",
  borderRadius: "24px",
  background: "rgba(255,255,255,0.5)",
  backdropFilter: "blur(20px)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
  textAlign: "center"
};

const cardTitle = {
  fontSize: "28px",
  fontWeight: "700",
  marginBottom: "25px"
};

/* GRID */
const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "15px",
  marginBottom: "25px"
};

const feature = {
  padding: "15px",
  borderRadius: "12px",
  background: "rgba(255,255,255,0.8)",
  fontWeight: "500",
  boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
};

/* TOTAL */
const totalBox = {
  padding: "20px",
  borderRadius: "14px",
  background: "linear-gradient(135deg, #22c55e, #4ade80)",
  color: "white",
  fontSize: "26px",
  fontWeight: "800",
  marginBottom: "25px"
};

const btnBig = {
  width: "100%",
  padding: "16px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  color: "white",
  fontSize: "18px",
  fontWeight: "600",
  cursor: "pointer"
};