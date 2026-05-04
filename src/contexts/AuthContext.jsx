import { createContext, useState, useContext } from 'react';

// 1. Create the Context
const AuthContext = createContext();

// 2. Create the Provider Component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // Initially logged out

  // Dummy login function sets a fake user
  const login = () => {
    setUser({ name: 'Alice' });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Create the custom hook for easy access
export function useAuth() {
  return useContext(AuthContext);
}
