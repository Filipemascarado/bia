import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaSun, FaMoon, FaChartBar } from "react-icons/fa";
import { useTheme } from "../contexts/ThemeContext.jsx";
import VersionInfo from "./VersionInfo";

const Header = ({ title }) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const isHome = location.pathname === "/";
  
  return (
    <header className="header">
      <h1>{title}</h1>
      <div className="header-controls">
        {isHome && (
          <Link to="/dashboard" className="btn-dashboard" title="Ver Dashboard">
            <FaChartBar /> Dashboard
          </Link>
        )}
        <VersionInfo />
        <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          title={isDarkMode ? "Tema claro" : "Tema escuro"}
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </header>
  );
};

Header.defaultProps = {
  title: "BIA 2026",
};

export default Header;
