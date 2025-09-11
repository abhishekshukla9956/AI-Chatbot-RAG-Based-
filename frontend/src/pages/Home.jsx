import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    } else {
      setUser("User");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    navigate("/");
  };

  const handleUpload = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/upload/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ text }),
      });
      if (res.ok) {
        alert("Text uploaded successfully");
        setText("");
      } else {
        const err = await res.json();
        alert("Upload failed :" + JSON.stringify(err));
      }
    } catch (err) {
      console.error(err);
      alert("Server Error");
    }
  };

  const handleQuery = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/query/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ question }),
      });
      if (res.ok) {
        const data = await res.json();
        setResponse(data.answer || "No response found");
      } else {
        const err = await res.json();
        alert("Query Failed :" + JSON.stringify(err));
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <div className="bg-blue-400 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Home</h1>
        <div className="flex gap-4 items-center">
          <span>{user}</span>
          <button
            onClick={handleLogout}
            className="bg-red-600 px-3 py-1 rounded hover:bg-red-800"
          >
            Logout
          </button>
        </div>
      </div>
      <div className="flex flex-col md:flex-row flex-1 p-6 gap-6">
        <div className="flex-1 bg-white p-6 rounded shadow flex flex-col gap-4">
          <h2 className="text-lg font-bold">Upload Text</h2>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter Text"
            className="border p-2 rounded w-full h-40"
          />
          <button
            onClick={handleUpload}
            className="bg-green-600 text-white py-2 rounded hover:bg-green-800"
          >
            Upload
          </button>
        </div>
        <div className="flex-1 bg-white p-6 rounded shadow flex flex-col gap-4">
          <h2 className="text-lg font-bold">Question</h2>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Enter your Question"
            className="border p-2 rounded w-full"
          />
          <button
            onClick={handleQuery}
            className="bg-green-500 text-whitepy-2 rounded hover:bg-green-800"
          >
            Submit
          </button>
          {response && (
            <div className="mt-4 p-3 border rounded bg-gray-200">
              <strong>Response:</strong>
              <p>{response}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
