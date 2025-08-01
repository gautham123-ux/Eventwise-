import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import NotFound from './Pages/NotFound/NotFound.jsx'
import Home from './Pages/Home/Home.jsx'
import Login from './Pages/Login/Login.jsx'
import Signup from './Pages/SignUp/Signup.jsx'
import Events from './Pages/Events/Events.jsx'
import OrganiserHome from './Pages/Organiser/OrganiserHome.jsx'
import RegisterEvents from './Pages/Organiser/RegisterEvents.jsx'
import BookEvent from './Pages/BookEvent/BookEvent.jsx'
import Booking_success from './Pages/BookEvent/Booking_success.jsx'
import UserProfile from './Pages/UserProfile/UserProfile.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/user/events" element={<Events />} />
        <Route path="/user/eventdetails" element={<BookEvent />} />
        <Route path="/organiser/home" element={<OrganiserHome />} />
        <Route path="/organiser/create" element={<RegisterEvents />} />
        <Route path="/success" element={<Booking_success />} />
        <Route path="/userprofile" element={<UserProfile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
