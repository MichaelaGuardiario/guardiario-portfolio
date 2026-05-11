export default function Portfolio() {
  const projects = [
    {
      title: "DeadLock",
      description:
        "A smart approach to reducing procrastination and managing distractions through task organization and productivity monitoring.",
      tech: ["Node.js", "Express.js", "MongoDB", "JavaScript"],
    },
    {
      title: "QEra Queue Management System",
      description:
        "A queue monitoring and management system designed to improve service efficiency and customer flow.",
      tech: ["Node.js", "MongoDB", "Express.js"],
    },
    {
      title: "UI/UX Design Collection",
      description:
        "A collection of interface designs, landing pages, dashboards, and mobile prototypes focused on accessibility and user experience.",
      tech: ["Figma", "Canva", "UI/UX"],
    },
  ];

  const skills = [
    "UI/UX Design",
    "Figma",
    "HTML",
    "CSS",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Wireframing",
    "Prototyping",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 text-gray-800">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Beyond the Screen
            </h1>
            <p className="text-sm text-gray-500">
              A Journey in Information Technology
            </p>
          </div>

          <div className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
            <a href="#skills" className="hover:text-blue-600 transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-blue-600 transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-sm text-blue-500 mb-4">
            UI/UX Designer • IT Student
          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
            Hi, I'm <span className="text-blue-600">Michaela</span>
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            I create meaningful digital experiences through creativity,
            empathy, and technology. My passion lies in designing intuitive
            interfaces and building systems that improve how people interact
            with technology.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-2xl shadow-lg"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-gray-300 hover:border-blue-500 hover:text-blue-600 transition px-6 py-3 rounded-2xl"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-80 h-80 rounded-[3rem] bg-gradient-to-br from-blue-200 via-white to-slate-200 shadow-2xl flex items-center justify-center border border-white">
            <div className="text-center px-6">
              <div className="w-28 h-28 rounded-full bg-blue-500 mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                MM
              </div>

              <h3 className="text-2xl font-bold mb-2">
                Michaela Guardiario
              </h3>

              <p className="text-gray-500">
                Aspiring UI/UX Designer & Web Developer
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20">
        <div className="bg-white rounded-[2rem] p-10 shadow-xl border border-gray-100">
          <p className="text-blue-500 font-semibold mb-2">ABOUT ME</p>

          <h3 className="text-4xl font-bold mb-6">
            Designing beyond aesthetics
          </h3>

          <p className="text-gray-600 text-lg leading-relaxed">
            I am an Information Technology student passionate about UI/UX
            design, web development, and digital problem-solving. I believe
            technology should not only function efficiently but also create
            meaningful and accessible experiences for users.
            <br />
            <br />
            Throughout my academic journey, I have worked on systems focused on
            productivity, user interaction, and service improvement while
            continuously developing my creativity and technical skills.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-blue-500 font-semibold mb-2">SKILLS</p>
          <h3 className="text-4xl font-bold">Technical Expertise</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition"
            >
              <p className="font-semibold">{skill}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-blue-500 font-semibold mb-2">PROJECTS</p>
          <h3 className="text-4xl font-bold">Recent Works</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-[2rem] p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6 text-2xl">
                ✨
              </div>

              <h4 className="text-2xl font-bold mb-4">{project.title}</h4>

              <p className="text-gray-600 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-slate-100 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-slate-700 rounded-[2rem] p-10 text-white shadow-2xl">
          <p className="uppercase tracking-[0.2em] text-sm mb-3 opacity-80">
            Educational Journey
          </p>

          <h3 className="text-4xl font-bold mb-4">
            Bachelor of Science in Information Technology
          </h3>

          <p className="text-lg opacity-90 mb-2">
            New Era University
          </p>

          <p className="opacity-80 leading-relaxed">
            Gaining experience in software development, web technologies,
            systems analysis, human-computer interaction, and UI/UX design.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
        <div className="bg-white rounded-[2rem] p-10 shadow-xl border border-gray-100 text-center">
          <p className="text-blue-500 font-semibold mb-2">CONTACT</p>

          <h3 className="text-4xl font-bold mb-6">
            Let's Connect
          </h3>

          <p className="text-gray-600 text-lg mb-10">
            I am open to opportunities, collaborations, and learning
            experiences in technology and design.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="mailto:yourgmail@gmail.com"
              className="bg-slate-50 hover:bg-blue-50 transition border border-gray-200 rounded-2xl p-6"
            >
              <h4 className="font-bold text-lg mb-2">Email</h4>
              <p className="text-gray-500">yourgmail@gmail.com</p>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              className="bg-slate-50 hover:bg-blue-50 transition border border-gray-200 rounded-2xl p-6"
            >
              <h4 className="font-bold text-lg mb-2">LinkedIn</h4>
              <p className="text-gray-500">Connect with me</p>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              className="bg-slate-50 hover:bg-blue-50 transition border border-gray-200 rounded-2xl p-6"
            >
              <h4 className="font-bold text-lg mb-2">GitHub</h4>
              <p className="text-gray-500">View repositories</p>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 border-t border-gray-200 mt-10">
        <p>© 2026 Michaela M. Guardiario • Digital Portfolio</p>
      </footer>
    </div>
  );
}
