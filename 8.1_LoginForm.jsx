import React, { useState } from "react";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (username === "" || password === "") {
      setMessage("All fields are required!");
    } /* else if (username === "admin" && password === "1234") {
      setMessage("Login successful!");
    } */ else {
      // setMessage("Invalid username or password");
      alert(`Username: ${username}, Password: ${password}`);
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
        {message && <p style={styles.message}>{message}</p>}
      </form>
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
  heading: {
    marginBottom: "20px",
  },
  form: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    width: "300px",
    textAlign: "center",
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
  message: {
    marginTop: "10px",
    fontWeight: "bold",
    color: "red",
  },
};
export default LoginForm;


/* 
Create a Simple Login form using React JS. 
--------------------------------------------------------
Step 1: Create React App
  - If you don’t already have a React app:
    cmd: npx create-react-app login-form
    cmd: cd login-form
    cmd: npm start
Step 2: LoginForm Component (with basic validation)
  - Create LoginForm.js
Step 3: Use the Component in App.js 
*/