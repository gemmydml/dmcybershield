export default function About() {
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
          About DMCyberShield
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#cbd5e1",
            lineHeight: "1.8",
            marginTop: "20px",
          }}
        >
          DMCyberShield is a cybersecurity company focused on
          helping organizations defend against modern cyber threats
          through proactive security services, monitoring, training,
          and incident response.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px",
            marginTop: "50px",
          }}
        >
          <div
            style={{
              background: "#0b1220",
              padding: "25px",
              borderRadius: "12px",
              border: "1px solid #00ffff33",
            }}
          >
            <h2 style={{ color: "#00ffff" }}>🎯 Our Mission</h2>
            <p>
              To provide world-class cybersecurity services that
              protect businesses, governments, and individuals from
              evolving cyber threats.
            </p>
          </div>

          <div
            style={{
              background: "#0b1220",
              padding: "25px",
              borderRadius: "12px",
              border: "1px solid #00ffff33",
            }}
          >
            <h2 style={{ color: "#00ffff" }}>👁️ Our Vision</h2>
            <p>
              To become a trusted global cybersecurity provider
              delivering innovative security solutions and digital
              resilience.
            </p>
          </div>

          <div
            style={{
              background: "#0b1220",
              padding: "25px",
              borderRadius: "12px",
              border: "1px solid #00ffff33",
            }}
          >
            <h2 style={{ color: "#00ffff" }}>🛡️ Our Expertise</h2>
            <p>
              SOC Monitoring, DFIR, Threat Hunting, Red Teaming,
              Penetration Testing, Cloud Security, Network Security,
              and GRC Compliance.
            </p>
          </div>
        </div>

        <div
          style={{
            marginTop: "60px",
            background: "#0b1220",
            padding: "30px",
            borderRadius: "15px",
            textAlign: "center",
          }}
        >
          <h2 style={{ color: "#00ffff" }}>
            Protecting Organizations Worldwide
          </h2>

          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "1.8",
            }}
          >
            DMCyberShield combines people, processes, and technology
            to help clients detect, prevent, and respond to cyber
            threats before they impact business operations.
          </p>
        </div>
      </div>
    </div>
  );
}