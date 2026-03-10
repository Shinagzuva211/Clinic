import React, { useState } from "react";
import "./Sign.css";
import { useNavigate } from "react-router-dom";
import i18n from "../../i18n/i18n";
import { useTranslation } from "react-i18next";

export default function Sign() {
  const [name, setName] = useState("");
  const [parol, setParol] = useState("");
  const [role, setRole] = useState(""); // Doctor yoki Mijoz
  const [job, setJob] = useState("");   // Doctor bo‘lsa kasb
  const { t } = useTranslation()

  const changeLng = (e) => {
    i18n.changeLanguage(e.target.value)
  }

  const navigate = useNavigate()
  const handleNavigate = () => {
    navigate('/index/')
  }
  return (
    <>
      <div className="wrapper">
        <form onSubmit={handleNavigate}>
          
          <div className="logo-lang">
            <div className="logo">
            <img src="logo.svg" alt="" />
            <h1>Life Care</h1>
          </div>

          <select onChange={changeLng} value={i18n.language}>
            <option value="en">English</option>
            <option value="uz">O'zbek</option>
          </select>

          </div>

          <div className="npts-btn">
            <div className="name-npt">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("Ismingiz")}
                required
              />
            </div>

            <div className="name-npt">
              <input
                type="password"
                value={parol}
                onChange={(e) => setParol(e.target.value)}
                placeholder={t("Parol_kiriting")}
                required
              />
            </div>

            <div className="type">
              <p>{t("Kirish_turi")} : </p>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="">Tanlang</option>
                <option value="doctor">Doctor</option>
                <option value="mijoz">Mijoz</option>
              </select>
            </div>

            {/* Agar Doctor tanlansa kasb select chiqadi */}
            {role === "doctor" && (
              <div className="type">
                <p>Kasbingiz: </p>
                <select value={job} onChange={(e) => setJob(e.target.value)}>
                  <option value="">Kasb tanlang</option>
                  <option value="terapevt">Terapevt</option>
                  <option value="stomatolog">Stomatolog</option>
                  <option value="kardiolog">Kardiolog</option>
                  <option value="pediatr">Pediatr</option>
                  <option value="laborant">Laborant</option>
                </select>
              </div>
            )}

            <div className="submit-btn">
              <button type="submit">{t("Kirish")}</button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
