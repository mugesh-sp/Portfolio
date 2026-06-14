export default function Services() {
  const services = [
    {
      icon: "🌐",
      title: "Business Websites",
      description:
        "Professional websites for businesses, restaurants, shops and local brands.",
    },
    {
      icon: "🚀",
      title: "Landing Pages",
      description:
        "High-converting landing pages designed to generate leads and sales.",
    },
    {
      icon: "👨‍💻",
      title: "Portfolio Websites",
      description:
        "Personal portfolio websites for students, freelancers and professionals.",
    },
    {
      icon: "🎨",
      title: "Website Redesign",
      description:
        "Transform outdated websites into modern and responsive experiences.",
    },
    {
      icon: "🛠",
      title: "Website Maintenance",
      description:
        "Regular updates, content changes and ongoing website support.",
    },
    {
      icon: "🤖",
      title: "AI-Powered Development",
      description:
        "Modern AI-assisted workflows for faster and smarter development.",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 px-6 bg-[#0b1120] text-white"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-cyan-400 tracking-widest">
            WHAT I CAN BUILD FOR YOU
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Services
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Modern website solutions designed to help businesses
            build a strong online presence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-8
                hover:border-cyan-400
                hover:-translate-y-2
                hover:shadow-[0_0_30px_rgba(0,212,255,0.2)]
                transition-all
                duration-300
              "
            >
              <div className="text-5xl mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {service.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}