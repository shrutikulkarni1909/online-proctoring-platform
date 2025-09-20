import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Instructions from "./pages/Instructions";
import Question from "./pages/Question";
import Result from "./pages/Result";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <h1 className="main-heading">Quiz Application</h1>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/instructions" element={<Instructions />} />
          <Route path="/question/:id" element={<Question />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </div>
    </Router>
  );
}


export default App;