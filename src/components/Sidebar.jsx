import React, { useState } from "react";
import "../App.css"
import {SidebarData }from "./SidebarData";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";

const Sidebar = () => {
  const [sidebar, setSidebar] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const [dropdown, setDropdown] = useState(null);

  const toggleSidebar = () => {
    setSidebar(!sidebar);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleDropdown = (index) => {
    setDropdown(dropdown === index ? null : index);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <button className="menu-btn" onClick={toggleSidebar}>
        <FaBars />
      </button>

      {sidebar && <div className="overlay" onClick={toggleSidebar}></div>}

      <div className={sidebar ? "sidebar active" : "sidebar"}>
        <div className="top-section">
          <button className="close-btn" onClick={toggleSidebar}>
            <FaTimes />
          </button>

          <button className="theme-btn" onClick={toggleDarkMode}>
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        <ul>
          {SidebarData.map((item, index) => (
            <li key={index}>
              <div
                className={`menu-item ${
                  activeIndex === index ? "active-menu" : ""
                }`}
                onClick={() => {
                  setActiveIndex(index);
                  if (item.submenu) handleDropdown(index);
                }}
              >
                <span>{item.icon}</span>
                <span>{item.title}</span>
              </div>

              {item.submenu && dropdown === index && (
                <ul className="submenu">
                  {item.submenu.map((sub, subIndex) => (
                    <li key={subIndex}>{sub.title}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <button className="logout-btn">Logout</button>
      </div>
    </div>
  );
};

export default Sidebar;