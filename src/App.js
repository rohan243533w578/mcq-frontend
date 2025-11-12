import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import QuizList from "./pages/QuizList";
import QuizForm from "./pages/QuizForm";
import TakeQuiz from "./pages/TakeQuiz";
import Leaderboard from "./pages/Leaderboard";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <Router>
      {/* 🌐 Navbar */}
      <nav style={styles.navbar}>
        <h3 style={styles.brand}>MCQ Website</h3>
        <div>
          <Link to="/" style={styles.link}>Login</Link>
          <Link to="/signup" style={styles.link}>Signup</Link>
          <Link to="/dashboard" style={styles.link}>Dashboard</Link>
          <Link to="/quizzes" style={styles.link}>Quizzes</Link>
          <Link to="/addquiz" style={styles.link}>Add Quiz</Link>
          <Link to="/leaderboard" style={styles.link}>Leaderboard</Link>
        </div>
      </nav>

      {/* 🧭 Routes */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/quizzes" element={<QuizList />} />
        <Route path="/addquiz" element={<QuizForm />} />
        <Route path="/quiz/:id" element={<TakeQuiz />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </Router>
  );
}

// 💅 Navbar Styling
const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    backgroundColor: "#1e1e1e",
    color: "white",
  },
  brand: {
    margin: 0,
    fontSize: "1.4rem",
    letterSpacing: "0.5px",
  },
  link: {
    marginLeft: "15px",
    textDecoration: "none",
    color: "white",
    fontWeight: "bold",
    fontSize: "1rem",
    transition: "0.3s",
  },
};

export default App;
