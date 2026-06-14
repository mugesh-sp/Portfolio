import { FaWhatsapp, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "100px 50px",
        background: "#050816",
        color: "white",
      }}
    >
      <div>
        <h3 style={{ marginBottom: "20px" }}>
          SP TECH STUDIO
        </h3>

<a
  href="https://wa.me/916382316817"
  target="_blank"
  rel="noreferrer"
  className="flex items-center gap-2 px-5 py-3 rounded-lg bg-green-500"
>
  <FaWhatsapp />
  WhatsApp
</a>
        <p className="flex items-center gap-3 mb-4">
  <FaMapMarkerAlt className="text-cyan-400" />
  Tamil Nadu, India
</p>

<p className="flex items-center gap-3 mb-4">
  <MdEmail className="text-cyan-400" />
  sptechstudio06@gmail.com
</p>

<p className="flex items-center gap-3 mb-4">
  <FaInstagram className="text-cyan-400" />
  @sp.tech_studio
</p>

        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "25px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="https://wa.me/916382316817"
            target="_blank"
            rel="noreferrer"
            style={{
              padding: "12px 20px",
              background: "#25D366",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
            }}
          >
            WhatsApp
          </a>

          <a
            href="mailto:sptechstudio06@gmail.com"
            style={{
              padding: "12px 20px",
              background: "#EA4335",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
            }}
          >
            Gmail
          </a>

          <a
            href="https://www.instagram.com/sp.tech_studio"
            target="_blank"
            rel="noreferrer"
            style={{
              padding: "12px 20px",
              background: "#E1306C",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
            }}
          >
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
}