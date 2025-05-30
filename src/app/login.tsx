'use client';

import { useState, useEffect } from 'react';

const USERNAME = process.env.NEXT_PUBLIC_USER_NAME;
const PASSWORD = process.env.NEXT_PUBLIC_PASSWORD;
const TOKEN_KEY = process.env.NEXT_PUBLIC_AUTH_TOKEN;

export default function DevAuth({ onAuthSuccess }: { onAuthSuccess: () => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (username === USERNAME && password === PASSWORD) {
      const token = btoa(`${username}:${password}`);
      localStorage.setItem(TOKEN_KEY, token);
      onAuthSuccess();
    } else {
      setError('❌ Invalid username or password');
    }
  };

  return (
    <div style={backdropStyles}>
      <div style={modalStyles}>
        <h2>🔐 Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={inputStyles}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyles}
          />
          {error && <p style={{ color: 'red', fontSize: 14 }}>{error}</p>}
          <button type="submit" style={buttonStyles}>Login</button>
        </form>
      </div>
    </div>
  );
}

// Styles (can move to CSS later if you want)
const backdropStyles: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  backgroundColor: 'rgba(0, 0, 0, 0.6)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 9999,
};

const modalStyles: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '8px',
  padding: '30px 40px',
  width: '100%',
  maxWidth: '400px',
  boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
};

const inputStyles: React.CSSProperties = {
  display: 'block',
  width: '100%',
  marginBottom: '15px',
  padding: '10px',
  fontSize: '16px',
  border: '1px solid #ccc',
  borderRadius: '4px',
};

const buttonStyles: React.CSSProperties = {
  padding: '10px 20px',
  fontSize: '16px',
  backgroundColor: '#0070f3',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};
