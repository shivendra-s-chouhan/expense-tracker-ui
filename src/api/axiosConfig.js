import axios from 'axios'; 


export const publicApi = axios.create({
  baseURL: 'http://localhost:8085'
})
export const privateApi = axios.create({
  baseURL: 'http://localhost:8085'
}); 

privateApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); 
    if(token) {
      config.headers.Authorization = `Bearer ${token}`; 
    }
    return config; 
  }, 
  (error) => {
    return Promise.reject(error); 
  }
);

privateApi.interceptors.response.use(
  (response) => response, 
  (error) => {
    if(error.response && (error.response.status === 401 || error.response.status === 403)){
      console.warn("Session expired or unauthorized. Logging out...");
      localStorage.removeItem('token'); 
      localStorage.removeItem('email'); 
      window.location.href = '/login';
    }
  }
);
