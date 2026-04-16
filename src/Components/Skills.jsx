import React from 'react';

const Skills = () => {
  const networkingSkills = [
    "Networking Basics",
    "Cybersecurity Fundamentals",
    "System Analysis",
    "Problem Solving"
  ];

  return (
    <section className="my-12 flex justify-center">
      
      <div className="bg-[#EED3D9] p-10 rounded-2xl shadow-lg w-full max-w-4xl text-center">
        
        <h2 className="text-3xl font-semibold text-pink-200 border-b-2 border-pink-300 pb-2">
          Skills
        </h2>

        <div className="mt-6">
          <h3 className="text-xl font-bold mb-4 text-[#4A2C2A]">
            Networking & Security
          </h3>

          {/* CENTER SKILLS */}
          <div className="flex flex-wrap justify-center gap-3">
            {networkingSkills.map((skill) => (
              <span
                key={skill}
                className="bg-[#E8C7D0] text-pink-700 px-4 py-2 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;