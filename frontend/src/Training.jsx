import { Link } from "react-router-dom";

export default function Training() {
  const courses = [
    {
      title: "SOC Analyst Training",
      price: "₦600,000",
      icon: "🛡️",
      description:
        "Learn SIEM, log analysis, threat detection, incident handling, and SOC operations."
    },
    {
      title: "Ethical Hacking Bootcamp",
      price: "₦800,000",
      icon: "💻",
      description:
        "Master penetration testing, reconnaissance, vulnerability assessment, and exploitation."
    },
    {
      title: "DFIR Training",
      price: "₦650,000",
      icon: "🚨",
      description:
        "Learn digital forensics, malware investigations, incident response, and evidence handling."
    },
    {
      title: "Cloud Security",
      price: "₦700,000",
      icon: "☁️",
      description:
        "Secure AWS, Azure, and Google Cloud environments against modern cyber threats."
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
            fontSize: "3rem"
          }}
        >
          Cybersecurity Training Programs
        </h1>

        <p
          style={{
            maxWidth: "800px",
            margin: "20px auto",
            color: "#cbd5e1"
          }}
        >
          Advance your cybersecurity career with industry-focused
          training programs delivered by experienced security professionals.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px"
        }}
      >
        {courses.map((course) => (
          <div
            key={course.title}
            style={{
              background: "#0b1220",
              border: "1px solid #00ffff33",
              borderRadius: "15px",
              padding: "25px"
            }}
          >
            <div style={{ fontSize: "2rem" }}>
              {course.icon}
            </div>

            <h3 style={{ color: "#00ffff" }}>
              {course.title}
            </h3>

            <p>{course.description}</p>

            <h4>{course.price}</h4>

            <Link
              to="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: "10px",
                background: "#00ffff",
                color: "#000",
                border: "none",
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              Enroll Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}