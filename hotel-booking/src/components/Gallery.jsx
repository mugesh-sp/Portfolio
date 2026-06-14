export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    "https://images.unsplash.com/photo-1582719508461-905c673771fd",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8",
    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c",
  ];

  return (
    <section
      id="gallery"
      style={{
        padding: "100px 50px",
        background: "#050816",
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
        Hotel Gallery
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "20px",
        }}
      >
        {images.map((img, index) => (
          <img
            key={index}
            src={`${img}?auto=format&fit=crop&w=800&q=80`}
            alt="hotel"
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              borderRadius: "15px",
            }}
          />
        ))}
      </div>
    </section>
  );
}