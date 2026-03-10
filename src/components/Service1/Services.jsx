import React from "react";
import "./Services.css";
import Header from "../Header";
import { Link } from "react-router-dom";

export default function Services() {
  const services = [
    {
      id: "checkup",
      title: "Umumiy Tekshiruv",
      desc: "Sizning sog‘lig‘ingizni nazorat qilish uchun muntazam tibbiy ko‘rik.",
      icon: "🩺",
    },
    {
      id: "dentistry",
      title: "Stomatologiya",
      desc: "Zamonaviy jihozlar bilan professional tish davolash xizmati.",
      icon: "🦷",
    },
    {
      id: "pediatrics",
      title: "Pediatriya",
      desc: "Turli yoshdagi bolalar uchun maxsus tibbiy xizmatlar.",
      icon: "👶",
    },
    {
      id: "cardiology",
      title: "Kardiologiya",
      desc: "Yurak tekshiruvlari va zamonaviy kardiologik xizmatlar.",
      icon: "❤️",
    },
    {
      id: "lab",
      title: "Laboratoriya",
      desc: "Aniq tahlillar va zamonaviy laboratoriya uskunalari.",
      icon: "🔬",
    },
    {
      id: "emergency",
      title: "Shoshilinch Yordam",
      desc: "24/7 tezkor va shoshilinch tibbiy yordam xizmati.",
      icon: "🚑",
    },
  ];

  return (
    <>
      <Header />
      <section id="services" className="services">
        <div className="container">
          <h2>Xizmatlarimiz</h2>
          <p className="services-subtitle">
            Biz siz va oilangiz uchun keng qamrovli tibbiy xizmatlarni taqdim etamiz.
          </p>
          <div className="service-list">
            {services.map((service) => (
              <Link
                to={`/service/${service.id}`}
                key={service.id}
                style={{textDecoration:'none'}}
                className="service-card"
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
