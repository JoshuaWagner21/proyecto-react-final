import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Cargar sesión guardada
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  // Login simulado
 
const login = (email, password) => {
  const fakeUser = {
    email,
    role: email.includes("admin") ? "admin" : "user",
  };

  setUser(fakeUser);
  localStorage.setItem("user", JSON.stringify(fakeUser));
  return true;
};

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
} 
// Hook para usar el contexto
export function useAuth() {
  return useContext(AuthContext);
}


