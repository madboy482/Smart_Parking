import React, { createContext, useEffect, useState } from 'react';

export const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('pd_user');
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {}
  }, []);

  const login = async ({ name, email, roll }) => {
    const u = { id: email || name, name, email, roll };
    setUser(u);
    localStorage.setItem('pd_user', JSON.stringify(u));
    return u;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pd_user');
  };

  const updateProfile = (patch) => {
    const next = { ...(user || {}), ...patch };
    setUser(next);
    localStorage.setItem('pd_user', JSON.stringify(next));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
