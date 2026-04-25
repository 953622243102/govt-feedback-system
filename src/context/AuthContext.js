import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // auth: { email, role, city } — city is only set for MP role
  const [auth, setAuth] = useState(null);

  function login(email, role, city = null) {
    setAuth({ email, role, city });
  }

  function logout() {
    setAuth(null);
  }

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
