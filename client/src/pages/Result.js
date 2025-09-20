import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Result() {
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem("score")) || 0;
    setScore(s);
    localStorage.removeItem("score");
  }, []);

  return (
    <div className="result-container">
      <h2>Test Complete</h2>
      <p>Your score: {score}/10</p>
      <button onClick={() => navigate('/login')}>Logout</button>
    </div>
  );
}