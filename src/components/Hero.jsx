import mugesh from "../assets/mugesh.PNG";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#050816] text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <p className="text-cyan-400 tracking-widest mb-4">
            WEB DEVELOPER • AI WORKFLOWS • DIGITAL CREATOR
          </p>

          <h1 className="text-6xl font-bold mb-6">
            Mugesh S
          </h1>

          <h2 className="text-4xl text-cyan-400 mb-6">
            Building Websites That Businesses Remember.
          </h2>

          <p className="text-gray-400 max-w-lg">
            Hi, I'm Mugesh S, founder of SP TECH STUDIO. I create modern
            websites, landing pages and digital experiences using modern
            development tools and AI-powered workflows.
          </p>

          <div className="flex gap-5 mt-12">
            <a
              href="#projects"
              className="bg-cyan-500 text-black px-8 py-4 rounded-xl font-semibold"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-cyan-500 text-white px-8 py-4 rounded-xl font-semibold"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src={mugesh}
            alt="Mugesh"
            className="w-87.5 rounded-[40px] border-4 border-cyan-500"
          />
        </div>

      </div>
    </section>
  );
}