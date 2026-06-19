
import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import Fricition from "../Pages/Fricition";
import Technology from "../Pages/Technology";
import Nonfricition from "../Pages/Nonfricition";
import Academic from "../Pages/Academic";
import Other from "../Pages/Other";
import Feedback from "../Pages/Feedback";

function Navbar({ setCartCount, setTotalPrice, setWishlistCount}) {
  return (
    <>
      <nav className="navbar">
        <ul>
          <li><Link to="/">HOME</Link></li>
          <li><Link to="/fiction">Fiction</Link></li>
          <li><Link to="/non-fiction">Non-Fiction</Link></li>
          <li><Link to="/academic">Academic</Link></li>
          <li><Link to="/technology">Technology</Link></li>
          <li><Link to="/other">Other</Link></li>
          <li><Link to="/feedback">Feedback</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<h2>Welcome to Online Book Store</h2>} />

        <Route
          path="/fiction"
          element={
            <Fricition
              setCartCount={setCartCount}
              setTotalPrice={setTotalPrice}
               setWishlistCount={setWishlistCount}
               
            />
          }
        />

        <Route
          path="/non-fiction"
          element={
            <Nonfricition
              setCartCount={setCartCount}
              setTotalPrice={setTotalPrice}
               setWishlistCount={setWishlistCount}
              
            />
          }
        />

        <Route
          path="/academic"
          element={
            <Academic
              setCartCount={setCartCount}
              setTotalPrice={setTotalPrice}
               setWishlistCount={setWishlistCount}
              
            />
          }
        />

        <Route
          path="/technology"
          element={
            <Technology
              setCartCount={setCartCount}
              setTotalPrice={setTotalPrice}
               setWishlistCount={setWishlistCount}
             
            />
          }
        />

        <Route
          path="/other"
          element={
            <Other
              setCartCount={setCartCount}
              setTotalPrice={setTotalPrice}
               setWishlistCount={setWishlistCount}
               
            />

    
          }
          

        />
        <Route path="/feedback" element={<Feedback />} />
      </Routes>
    </>
  );
}

export default Navbar;