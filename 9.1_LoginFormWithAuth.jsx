import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!username || !password) {
      setError("All fields are required!");
      return;
    }

    // Mock Authentication (replace with API later)
    if (username === "admin" && password === "1234") {
      localStorage.setItem("auth", "true"); // store auth state
      navigate("/dashboard"); // redirect to dashboard
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.heading}>Login</h2>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
      </form>
      {error && <p style={styles.error}>{error}</p>}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f5f5f5",
  },
  form: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    width: "300px",
    textAlign: "center",
  },
  heading: {
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
  error: {
    color: "red",
    fontWeight: "bold",
  },
};


/* 
Implement authentication in a React Login form to allow only valid users 
to log in, ensuring proper validation and redirection upon successful authentication.  
------------------------------------------------------------------------------------------
Step 1: Install React Router
  - In your React project run:
    cmd: npm install react-router-dom
Step 2: Create LoginForm.js
Step 3: Create Dashboard.js
Step 4: Setup Routes in App.js

How This Works
1. Login Validation:
      - If username = admin and password = 1234, authentication succeeds.
      - Otherwise, it shows an error message.
2. Auth State:
      - Uses localStorage to store a simple auth flag.
3. Private Route:
      - Blocks access to /dashboard unless logged in.
      - If not authenticated, redirects to login.
4. Logout:
      - Clears localStorage and redirects to login.

Would you like me to extend this further by showing how to replace 
mock authentication with a real backend API call (Node.js + Express + JWT) 
for production use?
*/