import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./components/Home";
import About from "./components/About";
import Account from "./components/Account";
import Login from "./components/Login";
import Logout from "./components/Logout";
import Signup from "./components/Signup";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const handleUserSessionState = (isLoggedIn) => {
    setLoggedIn(isLoggedIn);
  };
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout loggedIn={loggedIn}/>}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<Login handleLogin={handleUserSessionState}/>} /> 
          <Route path="/logout" element={<Logout handleLogout={handleUserSessionState}/>} />
          <Route path="/signup" element={<Signup />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
