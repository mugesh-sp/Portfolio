export default function Navbar() {
  return (
    <nav
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    padding: "20px 60px",
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(10px)",
    zIndex: 1000,
    color: "white",
  }}
></nav>
  );
}