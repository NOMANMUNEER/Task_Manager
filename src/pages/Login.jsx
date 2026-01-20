import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // TODO: Connect to Backend API later
    console.log("Logging in with:", email, password);
    navigate("/board"); // Temporary redirect to board
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
            <h2 style={styles.title}>Welcome Back</h2>
            <p style={styles.subtitle}>Enter your email and password to sign in</p>
        </div>

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
                type="email"
                placeholder="mail@simmmple.com"
                style={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
                type="password"
                placeholder="Min. 8 characters"
                style={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
          </div>

          <div style={styles.options}>
             <span style={styles.rememberMe}>Keep me logged in</span>
             <span style={styles.forgotPassword}>Forgot password?</span>
          </div>

          <button type="submit" style={styles.button}>Sign In</button>
        </form>
        
        <p style={styles.footerText}>
          Not registered yet? <Link to="/register" style={styles.link}>Create an Account</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F7FE", // Light Gray Theme Background
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    width: "400px",
    padding: "50px",
    backgroundColor: "#ffffff",
    boxShadow: "0px 20px 50px rgba(0,0,0,0.05)", // Soft, deep shadow
    borderRadius: "30px", // High rounding
    textAlign: "left",
  },
  header: {
    marginBottom: "40px",
    textAlign: "left"
  },
  title: {
    color: "#2B3674", // Dark Navy
    fontSize: "36px",
    fontWeight: "700",
    margin: "0 0 10px 0",
    letterSpacing: "-0.5px"
  },
  subtitle: {
    color: "#A3AED0", // Soft Gray
    fontSize: "16px",
    margin: 0,
    fontWeight: "400"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  label: {
    color: "#2B3674",
    fontSize: "14px",
    fontWeight: "600",
    marginLeft: "5px"
  },
  input: {
    padding: "18px 20px",
    fontSize: "14px",
    border: "1px solid #E9EDF7",
    borderRadius: "16px",
    backgroundColor: "#ffffff",
    outline: "none",
    color: "#2B3674",
    fontWeight: "500",
    transition: "border 0.2s",
  },
  options: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "14px",
    marginTop: "-10px"
  },
  rememberMe: {
    color: "#A3AED0",
    cursor: "pointer"
  },
  forgotPassword: {
    color: "#4318FF",
    fontWeight: "600",
    cursor: "pointer"
  },
  button: {
    padding: "18px",
    backgroundColor: "#4318FF", // Blurple
    color: "white",
    border: "none",
    borderRadius: "16px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "10px",
    transition: "background-color 0.2s",
    boxShadow: "0px 10px 20px rgba(67, 24, 255, 0.2)" // Button Glow
  },
  footerText: {
    marginTop: "30px",
    fontSize: "14px",
    color: "#2B3674",
    textAlign: "center",
    fontWeight: "500"
  },
  link: {
    color: "#4318FF", // Blurple
    textDecoration: "none",
    fontWeight: "700",
    marginLeft: "5px"
  },
};

export default Login;