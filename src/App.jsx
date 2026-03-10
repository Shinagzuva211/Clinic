import React from 'react'
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Services from './components/Service1/Services'
import ServiceDetail from './components/Details/ServicesDetail'
import Sign from './components/Sign/Sign'
import Home from './components/Home/Home'
import MyServices from './components/Times/Time'
export default function App() {
  return (
    <>
      
    <Router>
      <Routes>
        <Route path='/' element={<Sign/>}/>
        <Route path='/index/' element={<Home/>}/>
        <Route path='/services/' element={<Services/>}/>
        <Route path='/service/:id' element={<ServiceDetail/>}/>
        <Route path='/my-services/' element={<MyServices/>}/>

      </Routes>
    </Router>

    </>
  )
}
