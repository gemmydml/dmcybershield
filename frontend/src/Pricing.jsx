import { Link } from "react-router-dom";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "₦50,000/month",
      color: "#22c55e",
      features: [
        "Security Awareness Training",
        "Basic Vulnerability Assessment",
        "Email Support",
      ],
    },
    {
      name: "Professional",
      price: "₦150,000/month",
      color: "#00ffff",
      features: [
        "SOC Monitoring",
        "Threat Intelligence",
        "Incident Response",
        "Priority Support",
      ],
    },
    {
      name: "Enterprise MSSP",
      price: "Custom Quote",
      color: "#f59e0b",
      features: [
        "24/7 SOC",
        "Threat Hunting",
        "DFIR",
        "Cloud Security",
        "Dedicated Security Team",
      ],
    },
  ];

  const paymentMethods = [
    "Flutterwave",
    "Paystack",
    "Visa / Mastercard",
    "Bank transfer",
    "USDT / BTC / ETH",
  ];

  const currencies = ["USD", "EUR", "GBP", "NGN"];

  return (
    <div
      style={{
        background: "#050816",
        color: "white",
        minHeight: "100vh",
        padding: "60px 40px",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1
          style={{
            color: "#00ffff",
            fontSize: "3rem",
          }}
        >
          Security Plans
        </h1>

        <p
          style={{
            maxWidth: "700px",
            margin: "20px auto",
            color: "#cbd5e1",
          }}
        >
          Flexible cybersecurity solutions designed for startups,
          growing businesses, and large enterprises.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "18px",
            maxWidth: "980px",
            margin: "28px auto 0",
          }}
        >
          <section
            style={{
              background: "linear-gradient(135deg, rgba(15,23,42,0.98), rgba(17,24,39,0.98))",
              border: "1px solid #00ffff33",
              borderRadius: "16px",
              padding: "18px",
              textAlign: "left",
            }}
          >
            <h3 style={{ color: "#00ffff", marginBottom: "8px" }}>Payment options</h3>
            <p style={{ color: "#cbd5e1", lineHeight: 1.6, marginBottom: "10px" }}>
              Pay securely with Flutterwave, Paystack, cards, bank transfer, or crypto.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {paymentMethods.map((method) => (
                <span
                  key={method}
                  style={{
                    border: "1px solid #00ffff33",
                    borderRadius: "999px",
                    padding: "8px 10px",
                    background: "rgba(8, 47, 73, 0.6)",
                    color: "#e0f2fe",
                    fontSize: "0.92rem",
                  }}
                >
                  {method}
                </span>
              ))}
            </div>
          </section>

          <section
            style={{
              background: "linear-gradient(135deg, rgba(15,23,42,0.98), rgba(17,24,39,0.98))",
              border: "1px solid #00ffff33",
              borderRadius: "16px",
              padding: "18px",
              textAlign: "left",
            }}
          >
            <h3 style={{ color: "#00ffff", marginBottom: "8px" }}>Currencies accepted</h3>
            <p style={{ color: "#cbd5e1", lineHeight: 1.6, marginBottom: "10px" }}>
              We support local and international payments in NGN, USD, EUR, and GBP, with crypto support for approved plans.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {currencies.map((currency) => (
                <span
                  key={currency}
                  style={{
                    border: "1px solid #22c55e55",
                    borderRadius: "999px",
                    padding: "8px 10px",
                    background: "rgba(22, 163, 74, 0.12)",
                    color: "#bbf7d0",
                    fontSize: "0.92rem",
                  }}
                >
                  {currency}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "12px",
          margin: "0 auto 30px",
          maxWidth: "980px",
        }}
      >
        <a
          href="https://flutterwave.com/ng/"
          target="_blank"
          rel="noopener noreferrer"
          style={paymentButtonStyle}
        >
          Pay with Flutterwave
        </a>
        <a
          href="https://paystack.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={paymentButtonStyle}
        >
          Pay with Paystack
        </a>
        <a
          href="https://commerce.coinbase.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={paymentButtonStyle}
        >
          Pay with Crypto
        </a>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
        }}
      >
        {plans.map((plan) => (
          <div
            key={plan.name}
            style={{
              background: "#0b1220",
              border: `2px solid ${plan.color}`,
              borderRadius: "15px",
              padding: "30px",
            }}
          >
            <h2>{plan.name}</h2>

            <h1
              style={{
                color: plan.color,
              }}
            >
              {plan.price}
            </h1>

            <ul style={{ lineHeight: "2" }}>
              {plan.features.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>

            <Link
              to="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: "20px",
                width: "100%",
                padding: "12px",
                background: plan.color,
                color: "#020617",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              Get Started
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

const paymentButtonStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "44px",
  padding: "10px 14px",
  borderRadius: "999px",
  background: "linear-gradient(135deg, #22d3ee, #00ffff)",
  color: "#020617",
  textDecoration: "none",
  fontWeight: 800,
  boxShadow: "0 10px 24px rgba(34, 211, 238, 0.18)",
};