import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    fetch("https://mcq-backend-uvqa.onrender.com/api/quizzes")
      .then((res) => res.json())
      .then((data) => setQuizzes(data))
      .catch((err) => console.error("Error fetching quizzes:", err));
  }, []);

  return (
    <div style={styles.container}>
      <h2>🧠 Available Quizzes</h2>
      {quizzes.length === 0 ? (
        <p>No quizzes available. Add one from the “Add Quiz” page.</p>
      ) : (
        <div style={styles.quizGrid}>
          {quizzes.map((quiz) => (
            <div key={quiz._id} style={styles.card}>
              <h3>{quiz.title}</h3>
              <p>{quiz.description}</p>
              <Link to={`/quiz/${quiz._id}`}>
                <button style={styles.button}>Take Quiz</button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// 💅 Styling
const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
  },
  quizGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    backgroundColor: "#f8f9fa",
    padding: "20px",
    borderRadius: "10px",
    width: "250px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  button: {
    marginTop: "10px",
    backgroundColor: "#007bff",
    color: "white",
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
