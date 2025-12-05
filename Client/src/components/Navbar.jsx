import React from "react";

function Navbar() {
  return (
    <div className="bg-black h-20 w-full flex items-center justify-between px-8">
      {/* Logo */}
      <div className="text-white text-3xl font-bold">CRUD</div>

      {/* Menu Items */}
      <ul className="text-white flex gap-8 text-lg">
        <li className="cursor-pointer hover:text-gray-400">HOME</li>
        <li className="cursor-pointer hover:text-gray-400">ABOUT</li>
        <li className="cursor-pointer hover:text-gray-400">CONTACT</li>
      </ul>
    </div>
  );
}

export default Navbar;
