import React from "react";
import "../styles/Login.css";
import Navbar from "../components/Navbar";

export default function Login() {
  return (
    <>
      <Navbar />
      <div className="login-container">
        <div className="login-left">
          <h2>Login</h2>
          <p>Enter your Email ID or Mobile Number</p>
          <input type="text" placeholder="Enter Mobile Number or Email" />
          <input type="text" placeholder="Enter OTP" />
          <button>Continue</button>
          <p className="success-msg">You're great to go!</p>
        </div>

        <div className="login-right">
          <h3>Get access to your orders, wishlist and recommendations</h3>
          <p>Privacy policy · DALL·E · Flipkart</p>
          <div className="robot-text">🤖 AI Login Experience</div>
        </div>
      </div>
    </>
  );
}
