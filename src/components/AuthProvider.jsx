import { useCallback, useEffect, useState } from "react";
import { AuthContext } from "../hooks/AuthContext";
import { privateApi } from "../api/axiosConfig";


export  function AuthProvider({ children }){
  const [token, setToken] = useState(localStorage.getItem('token') || null); 
  const [email, setEmail] = useState(localStorage.getItem('email') || null); 
  const [userProfile, setUserProfile] = useState(null); 
  const [loadingProfile, setLoadingProfile] = useState(false); 
  console.log("=== AuthProvider Rendering ===");
  const loginUser = (jwtToken, email) => {
    localStorage.setItem('token', jwtToken);
    localStorage.setItem('email', email);
    setToken(jwtToken);
    setEmail(email);
  };

  const logoutUser = useCallback(() => {
    setToken(null);
    setEmail(null);
    setUserProfile(null);
    setLoadingProfile(false);
    window.location.href = '/';
  }, []);

  //fetch user profile
  const fetchUserProfile = useCallback(async (activeToken) => {
    const targetToken = activeToken || localStorage.getItem('token');
    if (!targetToken) return;
    setLoadingProfile(true);
    try {
      const response = await privateApi.get('/api/users/me');
      setUserProfile(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Failed to load user profile:", error);
      logoutUser(); // logout if the token is invalid or expired
    } finally {
      setLoadingProfile(false);
    }
  }, [logoutUser]);

  useEffect(() => {
    if (!token) {
      localStorage.removeItem('token');
      localStorage.removeItem('email');
      return;
    }

    localStorage.setItem('token', token);
    localStorage.setItem('email', email);

    const loadProfile = async () => {
      await fetchUserProfile(token);
    };

    loadProfile();
  }, [token, email, fetchUserProfile]);

  const isAuthenticated = !!token;
  
  return (
    <AuthContext.Provider value={{ token, email, loginUser, logoutUser, isAuthenticated, userProfile, loadingProfile, refreshProfile: fetchUserProfile }}>
      {children}
    </AuthContext.Provider>
  )
}