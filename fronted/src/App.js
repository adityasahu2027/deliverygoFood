import React from "react";
import Home from "./screen/Home";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./screen/Login";
import Signup from "./screen/Signup";
import '../node_modules/bootstrap-dark-5/dist/css/bootstrap-dark.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js';
import CartProvider from "./components/ContextReducer.js";
import MyOrders from "./screen/MyOrders.js";

const App = () => {


  
  return (
    <CartProvider>
    <Router>
      <div>
       <Routes>
          <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
       <Route path="/myOrder" element={<MyOrders/>} />
        </Routes>

      </div>
    </Router>
    </CartProvider>
  );
};

export default App;
