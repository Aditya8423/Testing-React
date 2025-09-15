import React, { useState } from 'react';
import '../styles/Testing.css'

const Testing = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [count, setCount] = useState(0);

  const handleLogin = () => {
    alert(`Logging in with Username: ${username} and Password: ${password}`);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Welcome to testing react</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ marginRight: '10px' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button onClick={handleLogin} style={{ marginLeft: '10px' }}>
          Login
        </button>
      </div>

      <div>
        <h2>Counter: {count}</h2>
        <button className="increament" onClick={() => setCount(count + 1)}>Increment</button>
        <button className="decreament" onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>
          Decrement
        </button>
      </div>
    </div>
  );
};

export default Testing;
