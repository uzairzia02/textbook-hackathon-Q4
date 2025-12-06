import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // In a real app, you'd check for a user session here.
    // For example, by calling supabase.auth.user()
    const session = localStorage.getItem('user-session');
    if (session) {
      setUser(JSON.parse(session));
    }
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user-session', JSON.stringify(userData));
    // Redirect to the dashboard or home page after login
    window.location.href = '/';
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user-session');
    // Redirect to the login page after logout
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
