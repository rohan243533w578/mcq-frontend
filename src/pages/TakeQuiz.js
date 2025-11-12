import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function TakeQuiz() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  useEffect(() => {
    fetch(`https://mcq-backend-uvqa.onrender.com/api/quizzes/${id}`)
      .then((res) => res.json())
      .then((data) => setQuiz(data))
      .catch((err) => console.error("Error fetching quiz:", err));
  }, [id]);

  const handleOptionSelect = (qIndex, option) => {
    setAnswers({ ...answers, [qIndex]: option });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let calculatedScore = 0;

    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) {
        calculatedScore++;
      }
    });

    setScore(calculatedScore);

    // ✅ Save score to leaderboard
    const username = localStorage.getItem("userEmail") || "Guest";
    fetch("https://mcq-backend-uvqa.onrender.com/api/leaderboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        quizTitle: quiz.title,
        score: calculatedScore,
        total: quiz.questions.length,
      }),
    })
      .then((res) => res.json())
      .then((data) => console.log("Score saved:", data))
      .catch((err) => console.error("Error saving score:", err));
  };

  if (!quiz) return <h3 style={{ textAlign: "center", marginTop: "40px" }}>Loading quiz...</h3>;

  return (
    <div style={styles.container}>
      <h2>{quiz.title}</h2>
      <p>{quiz.description}</p>
      <form onSubmit={handleSubmit} style={styles.form}>
        {quiz.questions.map((q, i) => (
          <div key={i} style={styles.questionBox}>
            <h4>{i + 1}. {q.questionText}</h4>
            {q.options.map((opt, j) => (
              <label key={j} style={styles.optionLabel}>
                <input
                  type="radio"
                  name={`question-${i}`}
                  value={opt}
                  checked={answers[i] === opt}
                  onChange={() => handleOptionSelect(i, opt)}
                  required
                />
                {opt}
              </label>
            ))}
          </div>
        ))}
        <button type="submit" style={styles.submitBtn}>Submit Quiz</button>
      </form>

      {score !== null && (
        <div style={styles.resultBox}>
          <h3>✅ You scored {score} / {quiz.questions.length}</h3>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    backgroundColor: "#f8f9fa",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  form: { marginTop: "20px" },
  questionBox: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "15px",
    border: "1px solid #ddd",
  },
  optionLabel: { display: "block", marginBottom: "8px" },
  submitBtn: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  resultBox: {
    textAlign: "center",
    marginTop: "30px",
    backgroundColor: "#e9ffe9",
    padding: "20px",
    borderRadius: "10px",
  },
};
