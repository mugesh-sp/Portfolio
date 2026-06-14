export default function Rooms() {
  const rooms = [
    {
      name: "Deluxe Room",
      price: "₹3,999",
    },
    {
      name: "Executive Suite",
      price: "₹5,999",
    },
    {
      name: "Presidential Suite",
      price: "₹9,999",
    },
  ];

  return (
    <section
      id="rooms"
      style={{
        padding: "100px 50px",
        background: "#0b1120",
        color: "white",
        transition: "0.3s ease",
        cursor: "pointer",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "48px",
          marginBottom: "60px",
        }}
      >
        Our Rooms
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "30px",
        }}
      >
        {rooms.map((room, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              padding: "30px",
              borderRadius: "20px",
            }}
          >
            <h3>{room.name}</h3>
            <p style={{ marginTop: "15px" }}>{room.price} / Night</p>

            <button
              style={{
                marginTop: "20px",
                padding: "12px 25px",
                background: "#d4af37",
                border: "none",
                borderRadius: "8px",
              }}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}