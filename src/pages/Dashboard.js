import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    alert("👋 Logged out successfully!");
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Welcome to the MCQ Dashboard 🎯</h2>
      <p>You are logged in successfully.</p>
      <button onClick={handleLogout} style={{ padding: "10px 20px" }}>Logout</button>
    </div>
  );
}
