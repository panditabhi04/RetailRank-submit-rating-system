import React from "react";
import { NavLink } from "react-router-dom";

const SidebarItem = ({ icon: Icon, label, to, isOpen }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group
        ${
          isActive
            ? "bg-blue-600 text-white shadow-lg"
            : "text-gray-300 hover:bg-gray-800 hover:text-white"
        }`
      }
    >
      <Icon size={22} />

      <span
        className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
          isOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
        }`}
      >
        {label}
      </span>
    </NavLink>
  );
};

export default SidebarItem;