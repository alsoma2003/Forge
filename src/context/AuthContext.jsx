import { createContext, useContext, useState } from 'react';
import { getUserByEmail } from '../data/users';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('forge_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (email, password) => {
    const found = getUserByEmail(email);
    if (found && found.password === password) {
      const userData = { ...found };
      delete userData.password;
      setUser(userData);
      localStorage.setItem('forge_user', JSON.stringify(userData));
      return { success: true, role: userData.role };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('forge_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
