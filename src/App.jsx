function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", position: "relative" }}>
      
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px",
          background: "black",
          color: "white",
          position: "sticky",
          top: 0,
          zIndex: 1000
        }}
      >
        <h2>PowerFit Gym</h2>
        <div>
          <a href="#home" style={{ margin: "10px", color: "white" }}>Home</a>
          <a href="#services" style={{ margin: "10px", color: "white" }}>Services</a>
          <a href="#pricing" style={{ margin: "10px", color: "white" }}>Pricing</a>
          <a href="#contact" style={{ margin: "10px", color: "white" }}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        style={{
          height: "90vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1599058917212-d750089bc07e')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "48px" }}>Transform Your Body Today</h1>
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          Join PowerFit Gym and start your fitness journey.
        </p>

        <a href="#contact">
          <button style={{ marginTop: "30px" }}>Join Now</button>
        </a>
      </section>

      {/* Services Section */}
      <section id="services" style={{ padding: "80px 20px", textAlign: "center" }}>
        <h2 style={{ marginBottom: "40px" }}>Our Services</h2>

        <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap" }}>
          {["Personal Training", "Weight Loss", "Muscle Building"].map((service, index) => (
            <div
              key={index}
              style={{
                width: "250px",
                padding: "20px",
                background: "#f4f4f4",
                borderRadius: "10px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              }}
            >
              <h3>{service}</h3>
              <p>Professional guidance and customized programs.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: "80px 20px", textAlign: "center", background: "#111", color: "white" }}>
        <h2 style={{ marginBottom: "40px" }}>Membership Plans</h2>

        <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap" }}>
          
          <div style={{ padding: "30px", background: "#222", borderRadius: "10px", width: "250px" }}>
            <h3>Basic</h3>
            <h2>₹999 / Month</h2>
            <p>Access to gym equipment</p>
          </div>

          <div style={{ padding: "30px", background: "#ff4c4c", borderRadius: "10px", width: "250px" }}>
            <h3>Standard</h3>
            <h2>₹1499 / Month</h2>
            <p>Gym + Cardio + Group Classes</p>
          </div>

          <div style={{ padding: "30px", background: "#222", borderRadius: "10px", width: "250px" }}>
            <h3>Premium</h3>
            <h2>₹2499 / Month</h2>
            <p>Personal Trainer + Diet Plan</p>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: "60px", textAlign: "center", background: "#f4f4f4" }}>
        <h2>Contact Us</h2>
        <p>Phone: 6304017733</p>
        <p>Email: powerfit@gmail.com</p>
      </section>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/916304017733?text=Hi%20I%20want%20to%20join%20PowerFit%20Gym"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          backgroundColor: "#25D366",
          color: "white",
          padding: "15px 20px",
          borderRadius: "50px",
          textDecoration: "none",
          fontWeight: "bold",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        WhatsApp
      </a>

    </div>
  );
}

export default App;