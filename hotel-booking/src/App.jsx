import Navbar from "./components/Navbar";
import Rooms from "./components/Rooms";
import Gallery from "./components/Gallery";
import Amenities from "./components/Amenities";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
function App() {
  return (
    
    
    <section
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(5,8,22,0.75), rgba(5,8,22,0.85)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80') center/cover",
        color: "white",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 40px",
        }}
      >
        <p
          style={{
            color: "#d4af37",
            letterSpacing: "4px",
            marginBottom: "20px",
          }}
        >
          LUXURY HOTEL EXPERIENCE
        </p>

        <h1
          style={{
            fontSize: "72px",
            marginBottom: "20px",
          }}
        >
          Book Your Perfect Stay
        </h1>

        <p
          style={{
            maxWidth: "600px",
            fontSize: "20px",
            color: "#d1d5db",
            marginBottom: "40px",
          }}
        >
          Experience comfort, elegance and world-class hospitality
          in our premium luxury hotel.
        </p>

        <div style={{ display: "flex", gap: "20px" }}>
          <button
            style={{
              padding: "15px 30px",
              border: "none",
              borderRadius: "10px",
              background: "#d4af37",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Book Now
          </button>

          <button
            style={{
              padding: "15px 30px",
              borderRadius: "10px",
              border: "1px solid white",
              background: "transparent",
              color: "white",
              cursor: "pointer",
            }}
          >
            View Rooms
            <>
  <Navbar />

  <section>
    {/* Hero section code */}
  </section>

  <Rooms />
  <Gallery />
  <Amenities />
  <Contacts />
  <Footer />
</>
          </button>
        </div>
      </div>
    </section>
  );
}

export default App;