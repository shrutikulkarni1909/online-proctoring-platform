import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Instructions() {
  const navigate = useNavigate();

  const startTest = () => {
    navigate('/question/1');
  };

  return (
    <div className="form-container">
      <h2>Test Instructions</h2>
      <ul style={{ textAlign: 'left', fontSize: '14px' }}>
        <li>10 MCQ questions will appear one by one.</li>
        <li>Face detection and tab monitoring will run throughout the test.</li>
        <li>If your face is not visible or you switch tabs, a warning will appear.</li>
        <li>Use “Next” and “Prev” buttons to navigate.</li>
        <li>Click “Submit Test” on the last question to finish.</li>
      </ul>
      <button onClick={startTest}>Begin Test</button>
    </div>
  );
}
