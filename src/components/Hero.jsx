import { Star } from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

const Hero = () => {
  return (
    <section
      id="home"
      className="bg-linear-to-r from-indigo-500 to-violet-500 text-white text-center py-24 relative overflow-hidden"
    >
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="flex bg-white/20 px-4 m-auto w-1/3 items-center gap-2 justify-center py-1 rounded-full text-sm font-semibold mb-6">
          <Star /> Trusted by 1M+ Users
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
          FASTag Recharge Made Simple
        </h1>
        <p className="text-lg md:text-xl mb-8 opacity-90">
          Your trusted platform for quick and secure FASTag recharge. Save time
          at toll plazas with seamless recharge experience and enjoy instant
          processing.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
            <NavLink to={'/login'}>

          <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold text-lg shadow-md hover:-translate-y-1 hover:shadow-lg transition">
            Recharge Now
          </button>
            </NavLink>
          <button className="border-2 border-white px-6 py-3 rounded-xl font-bold text-lg hover:bg-white/10 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
