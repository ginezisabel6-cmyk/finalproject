import React from "react";

const Contact = () => {
  return (
    <section className="my-16 text-center px-4">
      <h2 className="text-3xl font-semibold text-blue-600 mb-6">
        Contact
      </h2>

      <div className="bg-[#E8C7D0] p-6 rounded-lg shadow-md max-w-md mx-auto">
        <p className="text-lg mb-2">
          📧 Email: 
          <span className="font-medium"> ginezisabel6@gmail.com</span>
        </p>

        <p className="text-lg">
          📱 Phone: 
          <span className="font-medium"> 09513519926</span>
        </p>
      </div>
    </section>
  );
};

export default Contact;