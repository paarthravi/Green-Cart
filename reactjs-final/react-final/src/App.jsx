import React, { useState } from "react";
import { useSelector } from "react-redux";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Cart from "./Cart";
import PurchaseHistory from "./PurchaseHistory";
import ContactUs from "./ContactUs";
import AboutUs from "./AboutUs";
import GoogleLoginComponent from "./GoogleLoginComponent";
import FacebookLoginComponent from "./FacebookLoginComponent";
import LoginModal from "./LoginModal";
import "./App.css";
import '@fortawesome/fontawesome-free/css/all.min.css';

import { GoogleOAuthProvider } from "@react-oauth/google";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
        <BrowserRouter>
          <nav className="navbar">
            <Link to="/Home"> <i className="fa-solid fa-house"></i>Home</Link>
            <Link to="/Veg"><i className="fa-solid fa-carrot"></i>Veg</Link>
            <Link to="/NonVeg"><i className="fa-solid fa-drumstick-bite"></i>NonVeg</Link>
            <Link to="/Cart"><i className="fa-solid fa-cart-shopping"></i>Cart ({totalItems})</Link>
            <Link to="/PurchaseHistory"><i className="fa-solid fa-clock-rotate-left"></i>Purchase History</Link>
            <Link to="/ContactUs"><i className="fa-solid fa-phone"></i>Contact Us</Link>
            <Link to="/AboutUs"><i className="fa-solid fa-user"></i>About Us</Link>
            <button onClick={() => setIsModalOpen(true)}>Login</button> {/* Opens Modal */}
          </nav>

          <div className="container">
            <Routes>
            <Route path="/Home" element={<Home />} />
            <Route path="/Veg" element={<Veg />} />
            <Route path="/NonVeg" element={<NonVeg />} />
            <Route path="/Cart" element={<Cart />} />
            <Route path="/PurchaseHistory" element={<PurchaseHistory />} />
            <Route path="/ContactUs" element={<ContactUs />} />
            <Route path="/AboutUs" element={<AboutUs />} />
          </Routes>

          </div>
          
        </BrowserRouter>

        {/* Login Modal */}
        <LoginModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </GoogleOAuthProvider>
    </>
  );
}

export default App;
