import React, { useState } from "react";
import { Card, TextField, Button } from "@mui/material";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Example credentials
    if (username === "teacher" && password === "teacher123") {
      onLogin("teacher");
    } else if (username === "student" && password === "student123") {
      onLogin("student");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <Card style={{ width: 300, margin: "100px auto", padding: 20 }}>
      <h4 style={{ textAlign: "center" }}>LOGIN DETAILS</h4>
      <TextField
        fullWidth
        label="Username"
        onChange={(e) => setUsername(e.target.value)}
        margin="normal"
      />
      <TextField
        fullWidth
        label="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        margin="normal"
      />
      <Button variant="contained" color="primary" fullWidth onClick={handleLogin}>
        Login
      </Button>
    </Card>
  );
};

export default Login;
