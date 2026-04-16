import "./App.css";
import React from "react";

import AboutMe from "./Components/AboutMe";
import Education from "./Components/Education";
import Experience from "./Components/Experience";
import Skills from "./Components/Skills";
import Contact from "./Components/Contact";

function App() {
  return (
    <div className="bg-[#1a1216] text-white font-sans">

      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center px-10 py-20 bg-[linear-gradient(to_right,#c97b84,#2b1f24,#1a1216)] text-center">
        
        {/* LEFT TEXT */}
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold mb-4">
            Hi there, I'm Ma. Lourdes Isabel B. Ginez
          </h1>

          <p className="text-gray-300 mb-6">
           Network and Security & Designer crafting delicate digital blooms
          </p>

          <button className="bg-pink-300 text-black px-6 py-2 rounded-full shadow-lg hover:bg-pink-400">
            Discover More about me
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="mt-10 md:mt-0">
          <div className="bg-pink-200 p-4 rounded-2xl shadow-xl">
            <img
              src="https://via.placeholder.com/200"
              alt="profile"
              className="rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-10 py-16 bg-[#2b1f24] text-center">
        <AboutMe />
      </section>

      {/* SKILLS */}
      <section className="px-10 py-16 bg-[#2b1f24] text-center">
        <Skills />
      </section>

      {/* PROJECTS (using Education for now) */}
      <section className="px-10 py-16 bg-[#c89aa0] text-black">
        <Education />
      </section>

      {/* EXPERIENCE */}
      <section className="px-10 py-16 bg-[#c97b84] text-white">
        <Experience />
      </section>

      {/* CONTACT */}
      <section className="px-10 py-16 bg-[#1a1216]">
        <Contact />
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 bg-[#1a1216] text-gray-400">
        Made with 🌸 by Isabel © 2026
      </footer>

    </div>
  );
}

export default App;