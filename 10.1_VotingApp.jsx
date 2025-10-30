import React, { useState } from "react";

export default function VotingApp() {
  const [candidates, setCandidates] = useState([
    { id: 1, name: "Candidate A", votes: 0 },
    { id: 2, name: "Candidate B", votes: 0 },
    { id: 3, name: "Candidate C", votes: 0 },
  ]);

  const handleVote = (id) => {
    setCandidates(
      candidates.map((candidate) =>
        candidate.id === id
          ? { ...candidate, votes: candidate.votes + 1 }
          : candidate
      )
    );
  };

  const handleReset = () => {
    setCandidates(
      candidates.map((candidate) => ({ ...candidate, votes: 0 }))
    );
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Voting Application</h1>
      {candidates.map((candidate) => (
        <div key={candidate.id} style={styles.card}>
          <h2>{candidate.name}</h2>
          <p>Votes: {candidate.votes}</p>
          <button style={styles.button} onClick={() => handleVote(candidate.id)}>
            Vote
          </button>
        </div>
      ))}
      <button style={styles.resetButton} onClick={handleReset}>
        Reset All Votes
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
  },
  heading: {
    marginBottom: "20px",
  },
  card: {
    background: "#f5f5f5",
    margin: "10px auto",
    padding: "20px",
    borderRadius: "10px",
    width: "250px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
  },
  button: {
    padding: "10px 20px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  resetButton: {
    marginTop: "20px",
    padding: "12px 25px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};


/* 
WAP to create a voting application using React JS. 
-------------------------------------------------------------
Step 1: Create React App
  - If not already created:
    cmd: npx create-react-app voting-app
    cmd: cd voting-app
    cmd: npm start
Step 2: VotingApp Component 
  - Create VotingApp.js
Step 3: Use in App.js

How It Works
1. Candidates List:
    - Stored in a state array with id, name, and votes.
2. Voting Button:
    - Increases vote count for the selected candidate.
3. Reset Button:
    - Sets all votes back to 0.
4. Dynamic Updates:
    - React re-renders UI whenever state changes.
*/