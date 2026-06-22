import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("Sending your request...");

    try {
      const apiBase = typeof window !== "undefined" ? window.location.origin : "http://localhost:5000";
      const response = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to send your request right now.");
      }

      setStatus(data.message || "Your consultation request was received.");
      setFormData({ name: "", email: "", company: "", message: "" });
    } catch (error) {
      setStatus(error.message || "Something went wrong.");
    }
  };

  return (
    <div
      style={{
        background: "#050816",
        color: "white",
        minHeight: "100vh",
        padding: "60px 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            color: "#00ffff",
            textAlign: "center",
            fontSize: "3rem",
          }}
        >
          Contact DMCyberShield
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#cbd5e1",
            marginBottom: "40px",
          }}
        >
          Speak with our cybersecurity experts and discover how we can
          help protect your organization.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "30px",
          }}
        >
          <div
            style={{
              background: "#0b1220",
              padding: "30px",
              borderRadius: "15px",
            }}
          >
            <h2 style={{ color: "#00ffff" }}>
              Request Consultation
            </h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                style={inputStyle}
                required
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                style={inputStyle}
                required
              />

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company Name"
                style={inputStyle}
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your cybersecurity needs"
                rows="6"
                style={textareaStyle}
                required
              />

              <button type="submit" style={buttonStyle}>
                Request Consultation
              </button>
            </form>

            {status ? <p style={{ color: "#67e8f9", marginTop: "12px" }}>{status}</p> : null}
          </div>

          <div
            style={{
              background: "#0b1220",
              padding: "30px",
              borderRadius: "15px",
            }}
          >
            <h2 style={{ color: "#00ffff" }}>
              Contact Information
            </h2>

            <p>📧 support@dmcybershield.com</p>

            <p>📞 +234 XXX XXX XXXX</p>

            <p>🌍 Lagos, Nigeria</p>

            <hr
              style={{
                borderColor: "#00ffff33",
                margin: "20px 0",
              }}
            />

            <h3 style={{ color: "#00ffff" }}>
              Payment & Currency Support
            </h3>

            <p style={{ color: "#cbd5e1", lineHeight: "1.6" }}>
              We accept Flutterwave, Paystack, card payments, bank transfer, and crypto for approved engagements.
              International clients can pay in USD, EUR, and GBP, while local clients can also use NGN.
            </p>

            <ul>
              <li>Flutterwave</li>
              <li>Paystack</li>
              <li>Visa/Mastercard</li>
              <li>Bank transfer</li>
              <li>USDT, BTC, ETH</li>
            </ul>

            <hr
              style={{
                borderColor: "#00ffff33",
                margin: "20px 0",
              }}
            />

            <h3 style={{ color: "#00ffff" }}>
              Services We Provide
            </h3>

            <ul>
              <li>SOC Monitoring</li>
              <li>Incident Response</li>
              <li>Threat Hunting</li>
              <li>Penetration Testing</li>
              <li>Cloud Security</li>
              <li>GRC Compliance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  background: "#111827",
  border: "1px solid #00ffff33",
  color: "white",
  borderRadius: "8px",
  boxSizing: "border-box",
};

const textareaStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  background: "#111827",
  border: "1px solid #00ffff33",
  color: "white",
  borderRadius: "8px",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "#00ffff",
  color: "#000",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
};