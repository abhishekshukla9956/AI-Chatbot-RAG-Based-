import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    // frontend confirm password check
    if (password !== password2) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/api/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, password2 }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registration successful ✅");
        navigate("/");
      } else {
        // backend se aaye hue error messages dikhana
        if (data.username) alert("Username: " + data.username.join("\n"));
        if (data.email) alert("Email: " + data.email.join("\n"));
        if (data.password) alert("Password: " + data.password.join("\n"));
        if (data.non_field_errors)
          alert("Error: " + data.non_field_errors.join("\n"));
      }
    } catch (err) {
      console.error(err);
      alert("Server error, try again later.");
    }
  };

  return (
    <div className="flex h-screen bg-gray-500">
      {/* Left side image */}
      <div className="w-1/2 flex items-center justify-center">
        <img
          src="/images/register.png"
          alt="Register"
          className="w-3/4 rounded shadow-lg"
        />
      </div>

      {/* Right side form */}
      <div className="w-1/2 flex justify-center items-center">
        <form
          onSubmit={handleRegister}
          className="bg-white p-10 rounded shadow w-3/4 h-[520px] flex flex-col gap-7"
        >
          <h2 className="text-2xl font-bold">Register</h2>

          <input
            type="text"
            placeholder="Username"
            className="border p-2 rounded"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="border p-2 rounded"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            required
          />

          <button
            type="submit"
            className="bg-blue-900 text-white py-2 rounded hover:bg-blue-800"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
