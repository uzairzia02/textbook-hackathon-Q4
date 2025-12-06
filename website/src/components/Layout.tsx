import React from 'react';
import { AuthProvider } from '../context/AuthContext';

const Layout = ({ children }) => {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
};

export default Layout;
