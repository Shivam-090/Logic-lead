import { HomeIcon } from "lucide-react";
import React from "react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About <span className="text-indigo-600">LogicLead</span>
          </h2>

          <p className="text-gray-600 mb-4 leading-relaxed">
            Welcome to <span className="font-semibold text-indigo-600">LogicLead</span>, 
            your trusted platform for FASTag recharge. We make it easy for vehicle owners 
            to recharge their FASTag quickly and securely from anywhere.
          </p>

          <p className="text-gray-600 mb-8 leading-relaxed">
            Our goal is to save your time at toll plazas by providing a smooth 
            recharge experience with multiple payment options and instant updates.
          </p>

          
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-indigo-50 p-4 rounded-xl text-center">
              <div className="text-2xl md:text-3xl font-bold text-indigo-600">1M+</div>
              <div className="text-gray-700 text-sm mt-1">Happy Users</div>
            </div>
            <div className="bg-indigo-50 p-4 rounded-xl text-center">
              <div className="text-2xl md:text-3xl font-bold text-indigo-600">50+</div>
              <div className="text-gray-700 text-sm mt-1">Bank Partners</div>
            </div>
            <div className="bg-indigo-50 p-4 rounded-xl text-center">
              <div className="text-2xl md:text-3xl font-bold text-indigo-600">99.9%</div>
              <div className="text-gray-700 text-sm mt-1">Uptime</div>
            </div>
          </div>
        </div>

        
        <div className="flex justify-center md:justify-end">
          <div className="w-56 h-56 md:w-72 md:h-72 bg-linear-to-tr from-indigo-500 to-violet-500 rounded-3xl flex items-center justify-center shadow-lg">
            <span className="text-7xl">
                <HomeIcon className="w-30 h-30" />
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
