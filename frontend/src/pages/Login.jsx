import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8000/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        const data = await res.json();

        localStorage.setItem("token", data.access);
        localStorage.setItem("refresh", data.refresh);
        alert("Login successful");
        navigate("/home");
      } else {
        const errData = await res.json();
        alert("Login failed :" + JSON.stringify(errData));
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="flex h-screen bg-amber-300 ">
      <div className="w-1/2 flex items-center justify-center">
        <img
          src="/images/sign.png"
          alt="Sign In"
          className="w-2/3 rounded shadow-lg"
        />
      </div>
      <div className="w-1/2 flex justify-center items-center">
        <form
          onSubmit={handleLogin}
          className="bg-white p-10 rounded shadow w-2/3 flex flex-col gap-6"
        >
          <h2 className="text-2xl font-bold justify-center text-center">
            Login
          </h2>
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
          <button
            type="submit"
            className="bg-green-600 text-white py-2 rounded hover:bg-green-400 "
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
