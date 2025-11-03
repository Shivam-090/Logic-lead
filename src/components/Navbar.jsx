import { CardSim, User } from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="bg-linear-to-r from-indigo-500 to-violet-500 text-white sticky top-0 z-50 shadow-lg">
      <nav className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
        <div className="flex items-center gap-2 text-2xl font-extrabold">
          
          LogicLead
        </div>

       

        <div className="flex items-center gap-3">
            <NavLink to={'/login'}>
          <button className="bg-white/20 border border-white/30 px-4 py-2 rounded-lg backdrop-blur hover:bg-white/30 flex items-center gap-2 font-semibold">
            <CardSim /> <span className="hidden sm:inline">Wallet</span>
          </button>
            </NavLink>
            <NavLink to={'/login'}>

          <button className="bg-white/20 border border-white/30 px-4 py-2 rounded-lg backdrop-blur hover:bg-white/30 flex items-center gap-2 font-semibold">
            <User />
             <span className="hidden sm:inline">Profile</span>
          </button>
            </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
