import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./ServiceDetail.css";

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const serviceData = {
    checkup: {
      title: "Umumiy Tekshiruv",
      desc: "Umumiy sog‘liqni muntazam nazorat qilish uchun shifokorga yoziling.",
    },
    dentistry: {
      title: "Stomatologiya",
      desc: "Tish davolash va profilaktika bo‘yicha shifokorga yoziling.",
    },
    pediatrics: {
      title: "Pediatriya",
      desc: "Bolalar uchun pediatr qabuliga yoziling.",
    },
    cardiology: {
      title: "Kardiologiya",
      desc: "Yurak kasalliklari uchun kardiolog qabuliga yoziling.",
    },
    lab: {
      title: "Laboratoriya",
      desc: "Tahlil topshirish uchun laboratoriyaga yoziling.",
    },
    emergency: {
      title: "Shoshilinch Yordam",
      desc: "Tezkor tibbiy yordam uchun darhol murojaat qiling.",
    },
  };

  const service = serviceData[id];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
  });

  if (!service) {
    return (
      <div className="container">
        <h2>Xizmat topilmadi </h2>
        <Link to="/">Orqaga qaytish</Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newAppointment = {
      service: service.title,
      ...formData,
    };

    const savedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    savedAppointments.push(newAppointment);

    localStorage.setItem("appointments", JSON.stringify(savedAppointments));

    navigate("/my-services");
  };

  return (
    <div className="wrapper2">
      <div className="service-detail container">
        <h2>{service.title}</h2>
        <p>{service.desc}</p>

        <form className="appointment-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Ismingiz"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="+998 (**) *** ** **"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn">
            Yozilish
          </button>
        </form>

        <Link to="/services/" className="back-link">
          ⬅ Orqaga
        </Link>
      </div>
    </div>
  );
}
