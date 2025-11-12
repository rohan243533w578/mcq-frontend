import React, { useEffect, useState } from "react";

export default function Leaderboard() {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/leaderboard")
      .then((res) => res.json())
      .then((data) => setScores(data))
      .catch((err) => console.error("Error fetching leaderboard:", err));
  }, []);

  return (
    <div style={styles.container}>
      <h2>🏆 Leaderboard</h2>
      {scores.length === 0 ? (
        <p>No scores yet. Play a quiz to appear here!</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Username</th>
              <th>Quiz Title</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((entry, index) => (
              <tr key={entry._id}>
                <td>{index + 1}</td>
                <td>{entry.username}</td>
                <td>{entry.quizTitle}</td>
                <td>
                  {entry.score} / {entry.total}
                </td>
                <td>{new Date(entry.date).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
  },
  table: {
    margin: "20px auto",
    borderCollapse: "collapse",
    width: "80%",
    backgroundColor: "#f9f9f9",
  },
  th: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "10px",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #ccc",
  },
};
