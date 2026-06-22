import { useEffect, useState } from "react";
import { AuthContext } from "../hooks/AuthContext";


export  function AuthProvider({ children }){
  const [token, setToken] = useState(localStorage.getItem('token') || null); 
  const [email, setEmail] = useState(localStorage.getItem('email') || null); 

  useEffect(() => {
    if(token) {
      localStorage.setItem('token', token); 
      localStorage.setItem('email', email); 
    } else {
      localStorage.removeItem('token'); 
      localStorage.removeItem('email'); 
    }
  }, [token, email]);

  const loginUser = (jwtToken, email) => {
    setToken(jwtToken); 
    setEmail(email); 
  };

  const logoutUser = () => {
    setToken(null); 
    setEmail(null); 
  }; 

  const isAuthenticated = !!token;
  
  return (
    <AuthContext.Provider value={{ token, email, loginUser, logoutUser, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}