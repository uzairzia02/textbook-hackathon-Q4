import React, { useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => (
  <BrowserOnly>
    {() => {
      const [email, setEmail] = useState('');
      const [password, setPassword] = useState('');
      const { login } = useAuth();

      const handleLogin = (e) => {
        e.preventDefault();
        // In a real app, you'd call your backend here.
        login({ email });
      };

      return (
        <div>
          <h1>Login</h1>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Login</button>
          </form>
        </div>
      );
    }}
  </BrowserOnly>
);

export default LoginPage;
