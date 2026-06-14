import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#050816]/80 backdrop-blur-md border-b border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="SP TECH STUDIO"
            className="w-10 h-10"
          />

          <h1 className="text-white font-bold tracking-wider">
            SP TECH STUDIO
          </h1>
        </div>

        <a href="#skills" className="hover:text-cyan-400">
  Skills
</a>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#home" className="hover:text-cyan-400">Home</a>
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#skills" className="hover:text-cyan-400">Skills</a>
          <a href="#services" className="hover:text-cyan-400">Services</a>
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
          
        </div>

      </div>
    </nav>
  );
}