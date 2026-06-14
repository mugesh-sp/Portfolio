export default function Projects() {
  const projects = [
    {
      title: "Hotel Booking Website",
      description:
        "Modern hotel booking platform with responsive UI and booking workflow.",
      tech: "React • Tailwind CSS",
    },
    {
      title: "Restaurant Website",
      description:
        "Premium restaurant website with menu showcase and contact system.",
      tech: "React • Tailwind CSS",
    },
    {
      title: "Portfolio Website",
      description:
        "Personal branding website focused on design and performance.",
      tech: "React • Framer Motion",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 px-6 bg-[#0b1120] text-white"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-cyan-400 tracking-widest">
            MY WORK
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Featured Projects
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-cyan-400 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="h-56 bg-linear-to-br from-cyan-500/20 to-blue-900 flex items-center justify-center">
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>
              </div>

              <div className="p-6">
                <p className="text-gray-400 mb-4">
                  {project.description}
                </p>

                <p className="text-cyan-400 text-sm mb-6">
                  {project.tech}
                </p>

                <button className="w-full bg-cyan-500 text-black py-3 rounded-xl font-semibold">
                  View Project
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}