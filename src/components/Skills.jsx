export default function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "GitHub",
    "Vercel",
    "Excel",
    "Power BI",
  ];

  return (
    <section
  id="skills"
  className="py-24 px-6 bg-[#050816] text-white"
>
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-cyan-400 tracking-widest">
            MY SKILLS
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Technologies & Tools
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="
                bg-white/5
                backdrop-blur-lg
                border border-white/10
                rounded-2xl
                p-6
                text-center
                hover:border-cyan-400
                hover:scale-105
                transition-all
                duration-300
              "
            >
              <h3 className="text-xl font-semibold">
                {skill}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}