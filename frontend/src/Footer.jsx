export default function Footer() {
  const footerLinkStyle = {
    display: "inline-block",
    color: "#67e8f9",
    textDecoration: "none",
    marginBottom: "4px",
    wordBreak: "break-word",
  };

  return (
    <footer
      style={{
        background: "#0b1220",
        color: "#cbd5e1",
        padding: "40px",
        marginTop: "50px",
        borderTop: "1px solid #00ffff33",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
        }}
      >
        <div>
          <h2 style={{ color: "#00ffff" }}>DMCyberShield</h2>
          <p>
            Enterprise cybersecurity solutions helping organizations
            detect, prevent, and respond to cyber threats.
          </p>
        </div>

        <div>
          <h3 style={{ color: "#00ffff" }}>Services</h3>
          <p>SOC Monitoring</p>
          <p>Incident Response</p>
          <p>Penetration Testing</p>
          <p>Threat Hunting</p>
        </div>

        <div>
          <h3 style={{ color: "#00ffff" }}>Contact</h3>
          <a href="tel:09011854856" style={footerLinkStyle}>09011854856</a>
          <a href="tel:09014892773" style={footerLinkStyle}>09014892773</a>
          <a href="mailto:support@dmcybershield.com" style={footerLinkStyle}>support@dmcybershield.com</a>
          <p style={{ marginTop: "8px" }}>Use the email once it is active on your phone, or call the numbers above for immediate consultation.</p>
          <p>Lagos, Nigeria</p>
          <p>24/7 Security Operations Center</p>
        </div>
      </div>

      <hr
        style={{
          margin: "25px 0",
          borderColor: "#00ffff33",
        }}
      />

      <p style={{ textAlign: "center" }}>
        © 2026 DMCyberShield. All Rights Reserved.
      </p>
    </footer>
  );
}