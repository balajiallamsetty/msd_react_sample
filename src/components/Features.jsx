import React from "react";
import "./Features.css";

function Features({ setActivePage }) {
  return (
    <div className="features">
      <h2>✨ Features</h2>
      <div className="feature-grid">
        <div className="feature-card" onClick={() => setActivePage?.("meal")}>🥗 Meal Planning</div>
        <div className="feature-card" onClick={() => setActivePage?.("calorie")}>🔥 Calorie Tracking</div>
        <div className="feature-card" onClick={() => setActivePage?.("progress")}>📈 Progress Reports</div>
        <div className="feature-card" onClick={() => setActivePage?.("expert")}>👩‍⚕️ Expert Booking</div>
        <div className="feature-card" onClick={() => setActivePage?.("health")}>📝 Health Reports</div>
      </div>
    </div>
  );
}
export default Features;
