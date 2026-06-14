import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (
      username === "admin" &&
      password === "AP@123"
    ) {
      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      onLogin(true);
    } else {
      alert("Invalid Login");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1>A.P Industries Admin Login</h1>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
        style={{
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
        style={{
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;