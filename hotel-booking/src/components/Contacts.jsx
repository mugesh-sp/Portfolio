export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "100px 50px",
        background: "#050816",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "48px", marginBottom: "40px" }}>
        Book Your Stay
      </h2>

      <form
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <input placeholder="Your Name" />
        <input placeholder="Email Address" />
        <input placeholder="Check-in Date" type="date" />
        <input placeholder="Check-out Date" type="date" />

        <button
          style={{
            padding: "15px",
            background: "#d4af37",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
          }}
        >
          Reserve Now
        </button>
      </form>
    </section>
  );
}