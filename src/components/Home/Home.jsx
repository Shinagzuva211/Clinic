import React from 'react'
import './Home.css'
import Header from '../Header'
import { NavLink } from 'react-router-dom'
export default function Home() {
  return (
    <>
      <Header />
      <div className="container">
        <div className="big-image">
          
        </div>
        <section id="home" className="home">

          <div className="container home-content">
            <h1>Kilinikamizga xush kelibsiz!</h1>
            <p>
              Biz professional shifokorlar va zamonaviy jihozlar bilan yuqori sifatli tibbiy xizmat ko'rsatamiz. Sizning sog'lig'ingiz bizning ustuvor vazifamizdir.
            </p>

            <NavLink to={"/my-services/"}>
              <button className='btn'>Mening xizmatlarim</button>
            </NavLink>
          </div>

        </section>
      </div>
    </>
  )
}
