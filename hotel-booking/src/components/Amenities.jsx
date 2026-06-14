export default function Amenities() {
  const amenities = [
    "🏊 Swimming Pool",
    "📶 Free WiFi",
    "🍽️ Restaurant",
    "🚗 Free Parking",
    "🛎️ 24/7 Room Service",
    "💪 Fitness Center",
    "🧖 Spa & Wellness",
    "✈️ Airport Pickup",
  ];

  return (
    <section
      style={{
        padding: "100px 50px",
        background: "#0b1120",
        color: "white",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "48px",
          marginBottom: "60px",
        }}
      >
        Amenities
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {amenities.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              padding: "25px",
              borderRadius: "15px",
              textAlign: "center",
              fontSize: "20px",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}