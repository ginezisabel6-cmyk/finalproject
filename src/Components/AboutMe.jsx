import React from 'react';

const AboutMe = () => {
  return (
    <section className="my-12 text-center">
      
      {/* TITLE */}
      <h2 className="text-3xl font-semibold text-[#4A2C2A]">
        About Me
      </h2>

      {/* DESCRIPTION */}
      <p className="text-lg mt-4 text-gray-700 max-w-3xl mx-auto">
        I am a Network and Security student at the University of the Cordilleras with a strong interest in Networking. I am passionate about learning network operations, identifying vulnerabilities, and building secure and reliable infrastructures.
      </p>

    </section>
  );
};

export default AboutMe;