export default function Dashboard() {
  return (
    <div
      style={{
        background: "#050816",
        color: "white",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <h1
        style={{
          color: "#00ffff",
          marginBottom: "30px",
        }}
      >
        DMCyberShield Security Operations Center
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        <div style={cardStyle}>
          <h3>Active Threats</h3>
          <h1>12</h1>
        </div>

        <div style={cardStyle}>
          <h3>Security Events</h3>
          <h1>3,421</h1>
        </div>

        <div style={cardStyle}>
          <h3>Protected Assets</h3>
          <h1>84</h1>
        </div>

        <div style={cardStyle}>
          <h3>Security Score</h3>
          <h1>92%</h1>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "#0b1220",
          padding: "25px",
          borderRadius: "15px",
        }}
      >
        <h2 style={{ color: "#00ffff" }}>
          Recent Security Alerts
        </h2>

        <p>🔴 Critical Malware Detected</p>
        <p>🟠 Suspicious Login Attempt</p>
        <p>🟢 Firewall Blocked Unauthorized Traffic</p>
        <p>🔵 Cloud Configuration Updated</p>
        <p>🟡 Vulnerability Scan Completed</p>
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("loggedIn");
          window.location.href = "/login";
        }}
        style={{
          marginTop: "30px",
          background: "#00ffff",
          color: "#000",
          border: "none",
          padding: "12px 25px",
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}

const cardStyle = {
  background: "#0b1220",
  padding: "25px",
  borderRadius: "15px",
  border: "1px solid #00ffff33",
};