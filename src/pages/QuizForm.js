import React, { useState } from "react";

export default function QuizForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState([
    { questionText: "", options: ["", "", "", ""], correctAnswer: "" },
  ]);

  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      { questionText: "", options: ["", "", "", ""], correctAnswer: "" },
    ]);
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const quizData = { title, description, questions };

    try {
      const res = await fetch("https://mcq-backend-uvqa.onrender.com/api/quizzes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quizData),
      });

      if (res.ok) {
        alert("✅ Quiz created successfully!");
        setTitle("");
        setDescription("");
        setQuestions([{ questionText: "", options: ["", "", "", ""], correctAnswer: "" }]);
      } else {
        alert("❌ Failed to create quiz");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ Server error, try again later.");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Create a New Quiz 🧠</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Quiz Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="text"
          placeholder="Quiz Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.input}
          required
        />

        {questions.map((q, i) => (
          <div key={i} style={styles.questionBox}>
            <h4>Question {i + 1}</h4>
            <input
              type="text"
              placeholder="Enter question"
              value={q.questionText}
              onChange={(e) => handleQuestionChange(i, "questionText", e.target.value)}
              style={styles.input}
              required
            />
            {q.options.map((opt, j) => (
              <input
                key={j}
                type="text"
                placeholder={`Option ${j + 1}`}
                value={opt}
                onChange={(e) => handleOptionChange(i, j, e.target.value)}
                style={styles.option}
                required
              />
            ))}
            <input
              type="text"
              placeholder="Correct Answer"
              value={q.correctAnswer}
              onChange={(e) => handleQuestionChange(i, "correctAnswer", e.target.value)}
              style={styles.correct}
              required
            />
          </div>
        ))}

        <button type="button" onClick={handleAddQuestion} style={styles.addBtn}>
          ➕ Add Question
        </button>
        <button type="submit" style={styles.submitBtn}>
          🚀 Submit Quiz
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "40px" },
  form: { display: "inline-block", width: "400px", textAlign: "left" },
  input: { width: "100%", margin: "8px 0", padding: "8px" },
  questionBox: {
    border: "1px solid #ccc",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "8px",
    backgroundColor: "#fff",
  },
  option: { width: "100%", margin: "5px 0", padding: "6px" },
  correct: { width: "100%", marginTop: "8px", padding: "6px", backgroundColor: "#e8f0fe" },
  addBtn: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  submitBtn: {
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
