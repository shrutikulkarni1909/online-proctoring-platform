import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        const res = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password: pass })
        });
        if (res.ok) {
            localStorage.setItem("email", email); // ✅ store email
            navigate('/instructions');
        }
        else alert('Invalid credentials');
    };

    return (
        <div className="form-container">
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" required onChange={e => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" required onChange={e => setPass(e.target.value)} />
                <button type="submit">Login</button>
                <p onClick={() => navigate('/signup')}>Don't have an account? Sign up</p>
            </form>
        </div>
    );
}