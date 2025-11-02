import React from "react";
import "./Project.css";

const projects = [
  {
    id: 1,
    title: "EventEase",
    description:
      "An event planning and RSVP management application with user-friendly features and smart scheduling.",
    role: "Project Lead / Full Stack Developer",
    outcome:
      "Developed event creation, RSVP tracking, and stakeholder requirement features as part of a full SRS project.",
    tech: ["React", "Node.js", "MongoDB", "CSS3"],
    link: "#",
  },
  {
    id: 2,
    title: "Luna Wardrobe",
    description:
      "An online marketplace for women’s clothing with modern UI, dark mode, and immersive shopping experience.",
    role: "Frontend Developer",
    outcome:
      "Built a 7-page responsive website with product listings, lightbox gallery, and background audio integration.",
    tech: ["HTML5", "CSS3", "JavaScript", "Tailwind"],
    link: "#",
  },
  {
    id: 3,
    title: "Photo Viewer App",
    description:
      "An interactive photo gallery with favorites section, search feature, and lightbox image viewer.",
    role: "Frontend Developer",
    outcome:
      "Enhanced user experience with modern styling, Mozart background audio, and an intuitive favorites feature.",
    tech: ["React", "JavaScript", "Bootstrap"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto text-center relative">
      {/* 🌈 Subtle Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50 via-white to-teal-50 opacity-70"></div>

      {/* Title */}
      <h2 className="text-5xl font-extrabold text-emerald-700 mb-6 drop-shadow-sm">
        My Projects
      </h2>
      <div className="w-24 h-1 bg-emerald-500 mx-auto mb-10 rounded-full"></div>

      <p className="text-slate-600 max-w-2xl mx-auto mb-16 leading-relaxed">
        Explore some of my featured projects — showcasing strong technical
        foundations, creative interfaces, and practical problem-solving
        approaches in modern web development.
      </p>

      {/* Project Grid */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.id}
            className="bg-white/80 backdrop-blur-md border border-emerald-100 rounded-3xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-2 hover:scale-[1.02] p-8 text-left group duration-300"
          >
            {/* Project Title */}
            <h3 className="text-2xl font-semibold text-emerald-800 mb-3 group-hover:text-emerald-600 transition">
              {p.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-5">
              {p.description}
            </p>

            {/* Role & Outcome */}
            <div className="space-y-2 text-slate-700 mb-4">
              <p>
                <span className="font-semibold text-emerald-700">Role:</span>{" "}
                {p.role}
              </p>
              <p>
                <span className="font-semibold text-emerald-700">Outcome:</span>{" "}
                {p.outcome}
              </p>
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-6">
              {p.tech.map((tech, i) => (
                <span
                  key={i}
                  className="bg-emerald-100/60 text-emerald-800 text-xs font-medium px-3 py-1 rounded-full border border-emerald-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Button */}
            <div className="text-center">
              <a
                href={p.link}
                className="inline-block bg-emerald-600 text-white px-5 py-2 rounded-lg text-sm font-medium shadow-md hover:bg-emerald-700 hover:shadow-emerald-300/50 transition-all duration-300"
              >
                🔗 View Details
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Decorative Accent at Bottom */}
      <div className="mt-20 text-slate-500 text-sm italic">
        “Each project taught me a new lesson — not just about coding, but about
        creativity, patience, and purpose.”
      </div>
    </section>
  );
}
