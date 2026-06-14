import { useState } from "react";
import { supabase } from "./supabase";

function EmployeeLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const { data, error } = await supabase
      .from("employees")
      .select("*")
      .eq("username", username)
      .eq("password", password)
      .single();

    if (error || !data) {
      alert("Invalid Login");
      return;
    }

    const { data: freshEmployee } =
      await supabase
        .from("employees")
        .select("*")
        .eq("id", data.id)
        .single();

    onLogin(freshEmployee);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Employee Login</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={login}>
        Login
      </button>
    </div>
  );
}

export default EmployeeLogin;