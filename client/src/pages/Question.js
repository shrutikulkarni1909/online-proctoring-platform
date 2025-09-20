import * as faceapi from "face-api.js";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const questions = [
  { q: "What is the capital of France?", options: ["Paris", "London", "Rome", "Berlin"], answer: 0 },
  { q: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Venus", "Jupiter"], answer: 1 },
  { q: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: 1 },
  { q: "Which language runs in a web browser?", options: ["C", "Python", "Java", "JavaScript"], answer: 3 },
  { q: "Who painted the Mona Lisa?", options: ["Van Gogh", "Leonardo da Vinci", "Picasso", "Michelangelo"], answer: 1 },
  { q: "Which gas do plants absorb?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: 1 },
  { q: "H2O is the chemical formula for what?", options: ["Hydrogen", "Oxygen", "Water", "Salt"], answer: 2 },
  { q: "Which organ pumps blood?", options: ["Lungs", "Brain", "Liver", "Heart"], answer: 3 },
  { q: "What shape is a stop sign?", options: ["Square", "Triangle", "Octagon", "Circle"], answer: 2 },
  { q: "Which is the smallest prime number?", options: ["1", "2", "3", "5"], answer: 1 }
];

export default function Question() {
  const { id } = useParams();
  const qIndex = parseInt(id) - 1;
  const navigate = useNavigate();

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const loadModels = async () => {
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
      startCamera();
    };

    const handleTabSwitch = () => {
      alert("⚠️ You switched tabs!");
      setTabSwitchCount((prev) => prev + 1);
    };

    loadModels();
    window.addEventListener("blur", handleTabSwitch);

    return () => {
      window.removeEventListener("blur", handleTabSwitch);
      stopCamera();
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(async () => {
      if (!videoRef.current || !cameraActive) return;
      const detection = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions());
      if (!detection) alert("⚠️ Face not detected!");
    }, 3000);
    return () => clearInterval(interval);
  }, [cameraActive]);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
    videoRef.current.play();
    setCameraActive(true);
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
    }
    setCameraActive(false);
  };

  const handleOptionSelect = (index) => {
    setSelectedAnswers((prev) => ({ ...prev, [qIndex]: index }));
  };

  const goToQuestion = (num) => {
    navigate(`/question/${num}`);
  };

  const handleSubmit = async () => {
    stopCamera();
    const score = calculateScore();
    console.log({
      answers: selectedAnswers,
      tabSwitches: tabSwitchCount,
      email: localStorage.getItem("email"),
      score: calculateScore()
    });

    const res = await fetch("http://localhost:5000/api/auth/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        answers: selectedAnswers,
        tabSwitches: tabSwitchCount,
        email: localStorage.getItem("email"),
        score: score,

      }),
    });
    localStorage.setItem("score", calculateScore());
    navigate("/result");
  };

  const calculateScore = () => {
    let score = 0;
    for (let i = 0; i < questions.length; i++) {
      if (selectedAnswers[i] === questions[i].answer) score++;
    }
    return score;
  };

  return (
    <div className="question-container">
      <h3>Q{qIndex + 1}: {questions[qIndex].q}</h3>
      <div className="option-group">
        {questions[qIndex].options.map((opt, i) => (
          <div key={i} style={{ marginBottom: "6px" }}>
            <label>
              <input
                type="radio"
                name="option"
                checked={selectedAnswers[qIndex] === i}
                onChange={() => handleOptionSelect(i)}
              />{" "}
              {opt}
            </label>
          </div>
        ))}
      </div>


      <div className="video-container">
        <video ref={videoRef} width="300" height="220" style={{ borderRadius: '8px' }} />
      </div>

      <div className="button-group">
        <button disabled={qIndex === 0} onClick={() => goToQuestion(qIndex)}>Prev</button>
        {qIndex === questions.length - 1 ? (
          <button onClick={handleSubmit}>Submit Test</button>
        ) : (
          <button onClick={() => goToQuestion(qIndex + 2)}>Next</button>
        )}
      </div>

    </div>
  );
}
