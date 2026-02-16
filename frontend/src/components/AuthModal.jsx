import { useState } from "react";

export default function AuthModal({ mode, close, setLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = () => {
    if (mode === "signup") {
      localStorage.setItem("user", JSON.stringify({ email, password }));
      alert("Signup successful");
    } else {
      const user = JSON.parse(localStorage.getItem("user"));
      if (user?.email === email && user?.password === password) {
        setLoggedIn(true);
        localStorage.setItem("loggedIn", "true");
        close();
      } else {
        alert("Wrong credentials");
      }
    }
  };

  return (
    <div className="modal-bg">
      <div className="modal">
        <h2>{mode === "login" ? "Login" : "Signup"}</h2>

        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <br />
        <br />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <br />

        <button onClick={submit}>Continue</button>
        <br />
        <br />

        <button>Continue with Google</button>
        <br />
        <br />

        <button onClick={close}>Close</button>
      </div>
    </div>
  );
}
