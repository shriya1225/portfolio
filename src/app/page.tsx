import Navbar from "@/components/Navbar";

const projects = [
  {
    title: "Project One",
    description:
      "A brief description of what this project does and what you learned from building it.",
    tags: ["SolidWorks", "FEA", "Mechanical Design"],
    link: "#",
  },
  {
    title: "Project Two",
    description:
      "A brief description of what this project does and what you learned from building it.",
    tags: ["Python", "Arduino", "CAD"],
    link: "#",
  },
  {
    title: "Project Three",
    description:
      "A brief description of what this project does and what you learned from building it.",
    tags: ["MATLAB", "Simulation", "Control Systems"],
    link: "#",
  },
];

const skills = [
  {
    category: "Engineering",
    items: ["SolidWorks", "AutoCAD", "ANSYS", "MATLAB", "FEA"],
  },
  {
    category: "Programming",
    items: ["Python", "C++", "JavaScript", "Next.js"],
  },
  {
    category: "Tools",
    items: ["Arduino", "3D Printing", "LaTeX", "Git"],
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <section
          id="hero"
          className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800 px-6"
        >
          <div className="text-center max-w-2xl">
            <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-3">
              Hi, I&apos;m
            </p>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4">
              Shriya
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
              Mechanical Engineering Undergrad @ NUS
            </p>
            <p className="text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
              I&apos;m passionate about engineering design, problem-solving, and
              building things that work. Currently studying at the National
              University of Singapore.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href="#projects"
                className="px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 px-6 bg-white dark:bg-gray-900">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              About Me
            </h2>
            <div className="w-16 h-1 bg-indigo-600 mb-8 rounded" />
            <div className="text-gray-600 dark:text-gray-300 leading-relaxed space-y-4 text-lg">
              <p>
                I&apos;m a Mechanical Engineering student at the National
                University of Singapore (NUS), driven by a curiosity for how
                things work and a passion for designing elegant solutions.
              </p>
              <p>
                Outside of coursework, I enjoy [your interests here — e.g.
                hiking, building robots, photography]. I&apos;m always looking
                for opportunities to apply engineering skills to real-world
                problems.
              </p>
              <p>
                This portfolio is a collection of the projects and work
                I&apos;ve done throughout my studies and beyond.
              </p>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="py-24 px-6 bg-gray-50 dark:bg-gray-800"
        >
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Projects
            </h2>
            <div className="w-16 h-1 bg-indigo-600 mb-12 rounded" />
            <div className="grid md:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700"
                >
                  <h3 className="font-bold text-gray-900 dark:text-white text-xl mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    className="text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:underline"
                  >
                    View Project →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-24 px-6 bg-white dark:bg-gray-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Skills
            </h2>
            <div className="w-16 h-1 bg-indigo-600 mb-12 rounded" />
            <div className="grid md:grid-cols-3 gap-8">
              {skills.map((group) => (
                <div key={group.category}>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">
                    {group.category}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-gray-600 dark:text-gray-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="py-24 px-6 bg-gray-50 dark:bg-gray-800"
        >
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Get in Touch
            </h2>
            <div className="w-16 h-1 bg-indigo-600 mb-6 rounded mx-auto" />
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              Whether it&apos;s a project idea, internship opportunity, or just
              a hello — my inbox is open!
            </p>
            <a
              href="mailto:shriya0125@gmail.com"
              className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors mb-10"
            >
              Say Hello
            </a>
            <div className="flex justify-center gap-6">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <footer className="py-6 text-center text-sm text-gray-400 dark:text-gray-500 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
          © 2026 Shriya. Built with Next.js & Tailwind CSS.
        </footer>
      </main>
    </>
  );
}
