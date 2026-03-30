import { createContext, useContext, useState } from "react";
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const login = async (data) => {
    setToken(data);
    localStorage.setItem("token", data)
  };
  const Logout = async()=>{
    setToken(null);
    localStorage.removeItem("token")
  }
  const value = { token, setToken, Logout, login };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
