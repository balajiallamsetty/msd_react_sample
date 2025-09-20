import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaRocket,
  FaPhone,
  FaInfoCircle,
  FaShieldAlt,
  FaUtensils,
  FaFire,
  FaChartLine,
  FaUserMd,
  FaFileMedical
} from "react-icons/fa";
import "../pages/Dashboard.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <FaShieldAlt size={40} />
        <span>HealthyDiet</span>
      </div>
      <ul className="sidebar-nav">
        <li>
          <NavLink to="/dashboard/home">
            <FaTachometerAlt />
            <span>Home</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/features">
            <FaRocket />
            <span>Features</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/contact">
            <FaPhone />
            <span>Contact</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/about">
            <FaInfoCircle />
            <span>About</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/meal-planning">
            <FaUtensils />
            <span>Meal Planning</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/calorie-tracking">
            <FaFire />
            <span>Calorie Tracking</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/progress-reports">
            <FaChartLine />
            <span>Progress Reports</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/expert-booking">
            <FaUserMd />
            <span>Expert Booking</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/health-reports">
            <FaFileMedical />
            <span>Health Reports</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
