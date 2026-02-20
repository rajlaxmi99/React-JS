import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between bg-red-300 border-2 text-black py-4 px-6">
      <span className="font-bold text-xl">MyTask</span>

      <ul className="flex gap-8">
        <li className="cursor-pointer hover:font-bold transition-all duration-200">
          Home
        </li>
        <li className="cursor-pointer hover:font-bold transition-all duration-200">
          Your Tasks
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;