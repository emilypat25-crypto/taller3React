// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import { HashRouter, Routes, Route } from 'react-router-dom'
//Components de layout
import { Header } from './features/layout/components/Header'
import { Footer } from './features/layout/components/Footer'
import Content from './features/layout/components/Content'
//components views
import Articles from './features/views/components/Articles'
import { Offers } from './features/views/components/Offers'
//Components auth
import Myaccount from './features/auth/components/Myaccount'
import { Mybuys } from './features/auth/components/Mybuys'
import { Myfavorities } from './features/auth/components/Myfavorities'


function App() {


  return (
    <>
      <HashRouter>
        <Header></Header>
        <Routes>
          <Route path="/" element={<Content />}></Route>
          <Route path="/Articles" element={<Articles />} ></Route>
          <Route path="/Offers" element={<Offers />}></Route>
          <Route path="/Myaccount" element={<Myaccount />}></Route>
          <Route path="/Mybuys" element={<Mybuys />}></Route>
          <Route path="/Myfavorities" element={<Myfavorities />}></Route>



        </Routes>

        <Footer />
      </HashRouter>

    </>
  )
}

export default App;
