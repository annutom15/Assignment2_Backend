import React from "react";

export default function Home() {
  return (
    <div className="px-6 py-12 max-w-6xl mx-auto text-gray-800 space-y-20">

      {/* 🌟 Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-emerald-50 via-white to-teal-50 shadow-lg rounded-2xl p-12 text-center border border-emerald-100">
        {/* Soft animated gradient background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-100/50 via-transparent to-transparent animate-pulse"></div>

        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-4 tracking-tight">
            Hi, I’m <span className="text-emerald-700">Annu Tom</span> 👋
          </h1>
          <p className="text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
            A passionate student and aspiring software engineer pursuing an{" "}
            <span className="font-semibold text-slate-900">
              Advanced Diploma in Software Engineering – AI
            </span>{" "}
            at Centennial College, Toronto. I focus on creating smart, accessible, and
            innovative digital experiences that connect technology with people.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href="/images/resume1.pdf"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-700 text-white px-6 py-3 rounded-lg shadow hover:shadow-emerald-300/40 hover:scale-105 transition-all font-medium"
            >
              📄 View Resume
            </a>
            <a
              href="/projects"
              className="border border-emerald-700 text-emerald-700 px-6 py-3 rounded-lg hover:bg-emerald-50 hover:scale-105 transition-all font-medium"
            >
              🚀 View Projects
            </a>
          </div>
        </div>
      </section>

      {/* 🧾 Professional Summary */}
      <section className="bg-white shadow-md rounded-2xl p-10 text-center border border-emerald-100">
        <h2 className="text-3xl font-semibold text-emerald-700 relative inline-block">
          Professional Summary
          <span className="absolute left-0 right-0 -bottom-2 mx-auto w-20 h-1 bg-emerald-500 rounded-full"></span>
        </h2>

        <p className="text-slate-700 max-w-4xl mx-auto leading-relaxed mt-6">
          I am a creative and detail-oriented software development student with hands-on
          experience in full-stack development. Skilled in modern frameworks such as{" "}
          <strong>React.js, Node.js, Express, and MongoDB</strong>, I focus on designing
          digital solutions that are scalable, user-friendly, and aesthetically refined.
        </p>
        <p className="text-slate-700 max-w-4xl mx-auto leading-relaxed mt-4">
          My experience in customer service and academic collaboration has enhanced my
          ability to lead, communicate, and adapt quickly. I believe in a balanced blend
          of technical expertise and human-centered design principles.
        </p>
      </section>

      {/* 🌟 Key Highlights */}
      <section className="bg-gradient-to-b from-white to-emerald-50 shadow-lg rounded-2xl p-10 border border-emerald-100">
        <h2 className="text-3xl font-semibold mb-8 text-emerald-700 text-center relative inline-block">
          Key Highlights
          <span className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-20 h-1 bg-emerald-500 rounded-full"></span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: "💻 Technical Skills",
              text: "React.js, Node.js, Express, MongoDB, Tailwind CSS, and Python.",
            },
            {
              title: "🎯 Career Interests",
              text: "Full-stack development, AI integration, and secure cloud solutions.",
            },
            {
              title: "🤝 Soft Skills",
              text: "Leadership, collaboration, adaptability, and effective communication.",
            },
            {
              title: "🚀 Current Focus",
              text: "Developing interactive web apps using React and cloud APIs.",
            },
            {
              title: "📚 Education",
              text: "Advanced Diploma in Software Engineering – AI at Centennial College.",
            },
            {
              title: "🌎 Languages",
              text: "Fluent in English, Malayalam, and Hindi.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-xl border border-emerald-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition transform"
            >
              <h3 className="font-semibold text-lg mb-2 text-emerald-800">
                {item.title}
              </h3>
              <p className="text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 💡 Mission Statement */}
      <section className="bg-white shadow-md rounded-2xl p-10 text-center border border-emerald-100">
        <h2 className="text-3xl font-semibold mb-4 text-emerald-700 relative inline-block">
          Mission Statement
          <span className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-20 h-1 bg-emerald-500 rounded-full"></span>
        </h2>

        <p className="text-slate-700 max-w-3xl mx-auto leading-relaxed mt-6">
          My mission is to fuse creativity, problem-solving, and empathy to create
          software that improves everyday life. I aspire to contribute to projects that
          emphasize sustainability, accessibility, and innovation in technology.
        </p>
        <p className="text-slate-700 max-w-3xl mx-auto leading-relaxed mt-4">
          Through lifelong learning and collaboration, I aim to evolve as a professional
          who uses technology responsibly to make a difference in the modern digital era.
        </p>

        <div className="mt-10">
          <a
            href="/contact"
            className="bg-emerald-700 text-white px-8 py-3 rounded-lg shadow hover:shadow-emerald-300/40 hover:scale-105 transition-all font-medium"
          >
            ✉️ Get in Touch
          </a>
        </div>
      </section>

      {/* 👤 Personal Touch */}
      <section className="bg-gradient-to-r from-emerald-50 to-white rounded-2xl p-10 text-center shadow-inner border border-emerald-100">
        <h2 className="text-3xl font-semibold mb-4 text-emerald-700 relative inline-block">
          Beyond Coding
          <span className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-20 h-1 bg-emerald-500 rounded-full"></span>
        </h2>

        <p className="text-slate-700 max-w-3xl mx-auto leading-relaxed mt-6">
          Outside the world of code, I’m passionate about creative arts, design, and
          photography. These interests fuel my eye for aesthetic design and bring
          harmony to the visual elements in my projects.
        </p>
        <p className="text-slate-700 max-w-3xl mx-auto leading-relaxed mt-4">
          I see programming as more than logic — it’s a creative craft that bridges
          imagination and impact. Every interface, every function, is an opportunity to
          make technology more human.
        </p>
      </section>

      {/* ✨ Closing Note */}
      <footer className="text-center text-slate-500 text-sm pt-8 border-t border-gray-200">
        <p>
          © {new Date().getFullYear()} <span className="text-emerald-700 font-medium">Annu Tom</span>. All Rights Reserved.
        </p>
        <p className="mt-1 italic">Crafted with 💚 passion, purpose, and React.</p>
      </footer>
    </div>
  );
}
