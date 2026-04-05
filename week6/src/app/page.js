import Image from "next/image";

export default function Home() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>

      {/* Hero Section */}
      <section style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "90vh", backgroundColor: "#111", color: "#fff", padding: "50px" }}>
        
        {/* Left Text */}
        <div style={{ maxWidth: "50%" }}>
          <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>Hi, I'm Sabiha</h1>
          <h2 style={{ fontSize: "1.5rem", color: "#1E90FF", marginBottom: "20px" }}>Computer Science Student</h2>
          <p style={{ fontSize: "1rem", lineHeight: "1.6" }}>
            I am passionate about AI, Web Development, and building simple projects that help people. I enjoy learning new technologies and creating useful applications.
          </p>
          <button style={{ marginTop: "20px", padding: "10px 20px", backgroundColor: "#1E90FF", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "1rem" }}>
            Contact Me
          </button>
        </div>

        {/* Right Image */}
        <div>
          <Image 
            src="/profile.jpg" 
            width={200} 
            height={200} 
            style={{ borderRadius: "50%", border: "3px solid #1E90FF" }} 
            alt="Sabiha" 
          />
        </div>

      </section>

      {/* About Me Section */}
      <section style={{ backgroundColor: "#222", color: "#fff", padding: "50px", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>About Me</h2>
        <p style={{ maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
          I am Sabiha, a Computer Science student. I love learning AI, Web Development, and creating simple projects that make life easier. I enjoy experimenting with new technologies and building things that can help people.
        </p>
      </section>

      {/* Skills Section */}
      <section style={{ backgroundColor: "#111", color: "#fff", padding: "50px", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Skills</h2>
        <p>Python | JavaScript | React | Next.js | AI & Machine Learning | Web Development</p>
      </section>

      {/* Projects Section */}
      <section style={{ backgroundColor: "#222", color: "#fff", padding: "50px", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Projects</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
          <div style={{ backgroundColor: "#333", padding: "20px", borderRadius: "10px", width: "250px" }}>
            <h3>AI Disease Predictor</h3>
            <p>Predicts diseases based on symptoms using AI.</p>
          </div>
          <div style={{ backgroundColor: "#333", padding: "20px", borderRadius: "10px", width: "250px" }}>
            <h3>Student Grade Predictor</h3>
            <p>Predicts grades based on study hours and attendance.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
