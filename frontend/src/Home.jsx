import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero-page">
      <div className="hero-card">
        <p className="eyebrow">Cybersecurity • Incident Response • Training</p>
        <h1 className="hero-title">DMCyberShield</h1>

        <h2 className="hero-subheading">Enterprise Cybersecurity Solutions</h2>

        <p className="hero-description">
        Protect your business against cyber threats with
        SOC Monitoring, DFIR, Penetration Testing, Cloud Security,
        GRC, Threat Hunting, Incident Response, and Security Training.
      </p>

        <div className="hero-actions">
        <Link to="/contact" className="btn btn-primary">
          Request Consultation
        </Link>

        <Link to="/training" className="btn btn-secondary">
          Explore Training
        </Link>
        </div>
      </div>
    </section>
  );
}