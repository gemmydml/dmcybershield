import { Link } from "react-router-dom";

export default function Services() {
  const services = [
    {
      title: "SOC Monitoring",
      icon: "🛡️",
      description:
        "24/7 Security Operations Center monitoring with real-time threat detection and alerting."
    },
    {
      title: "DFIR",
      icon: "🚨",
      description:
        "Digital Forensics and Incident Response services to investigate and contain cyber attacks."
    },
    {
      title: "Penetration Testing",
      icon: "🎯",
      description:
        "Comprehensive security assessments to identify vulnerabilities before attackers do."
    },
    {
      title: "Red Teaming",
      icon: "⚔️",
      description:
        "Advanced adversarial simulations to test your security defenses and readiness."
    },
    {
      title: "Threat Hunting",
      icon: "🔍",
      description:
        "Proactive search for hidden threats and indicators of compromise across environments."
    },
    {
      title: "Cloud Security",
      icon: "☁️",
      description:
        "Secure AWS, Azure, and Google Cloud infrastructures against modern attacks."
    },
    {
      title: "Network Security",
      icon: "🌐",
      description:
        "Firewall management, IDS/IPS deployment, segmentation, and network hardening."
    },
    {
      title: "GRC Compliance",
      icon: "📋",
      description:
        "Governance, Risk, and Compliance support for ISO 27001, PCI DSS, and more."
    }
  ];

  return (
    <div
      style={{
        background: "#050816",
        color: "white",
        minHeight: "100vh",
        padding: "60px 40px"
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1
          style={{
            color: "#00ffff",
            fontSize: "3rem",
            marginBottom: "10px"
          }}
        >
          Enterprise Security Services
        </h1>

        <p
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            color: "#b0b8c5"
          }}
        >
          DMCyberShield provides enterprise-grade cybersecurity
          solutions designed to protect organizations from
          ransomware, insider threats, cloud attacks, and
          advanced persistent threats.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px"
        }}
      >
        {services.map((service) => (
          <div
            key={service.title}
            style={{
              background: "#0b1220",
              border: "1px solid #00ffff33",
              borderRadius: "15px",
              padding: "25px",
              transition: "0.3s"
            }}
          >
            <div
              style={{
                fontSize: "2rem",
                marginBottom: "10px"
              }}
            >
              {service.icon}
            </div>

            <h3 style={{ color: "#00ffff" }}>
              {service.title}
            </h3>

            <p
              style={{
                color: "#cbd5e1",
                lineHeight: "1.7"
              }}
            >
              {service.description}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: "60px"
        }}
      >
        <h2 style={{ color: "#00ffff" }}>
          Need Immediate Protection?
        </h2>

        <p>
          Speak with our security experts and strengthen your
          organization's cyber resilience today.
        </p>

        <Link
          to="/contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#00ffff",
            color: "#000",
            border: "none",
            padding: "15px 30px",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
            textDecoration: "none",
          }}
        >
          Request Consultation
        </Link>
      </div>
    </div>
  );
}