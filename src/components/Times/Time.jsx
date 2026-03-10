import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Time.css"
export default function MyServices() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(saved);
  }, []);

  const refresh = () => {
    window.location.reload(true)
  }

  if (appointments.length === 0) {
    return (
      <div className="container">
        <h2>Sizda hali yozilgan xizmatlar yo‘q</h2>
        <Link to="/services">⬅ Xizmatlarga qaytish</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Mening yozilgan xizmatlarim</h2>
      <ul>
        {appointments.map((a, index) => (
          <li key={index}>
            <strong>{a.service}</strong> : <br />{a.name},<br /> {a.phone},<br /> {a.date}, <br /> {a.time}
          </li>
        ))}
      </ul>

      <Link to="/services" className="btn">⬅ Xizmatlarga qaytish</Link>
    </div>
  );
}
