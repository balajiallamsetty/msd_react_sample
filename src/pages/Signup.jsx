import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    // ✅ Get existing users or empty array
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    // ✅ Check if email already exists
    const userExists = existingUsers.some((user) => user.email === email);
    if (userExists) {
      alert("User with this email already exists!");
      return;
    }

    // ✅ Create new user object
    const newUser = { username, email, password };

    // ✅ Add new user to users array
    existingUsers.push(newUser);

    // ✅ Save updated users array back to localStorage
    localStorage.setItem("users", JSON.stringify(existingUsers));

    alert("Signup successful! You can login now.");
    navigate("/login");
  };

  return (
    <div className="signup">
      <h2>Signup</h2>
      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Signup</button>
      </form>
      <p>
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Signup;
