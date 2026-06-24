import './LoginPage.css'
import { useContext } from 'react';
import { AuthContext } from '../hooks/AuthContext';
import { useState } from 'react';
import { publicApi } from '../api/axiosConfig'; 

export function LoginPage() {
  const { loginUser } = useContext(AuthContext); 
  const [credentials, setCredentials] = useState({email: '', password: ''});
  const [error, setError] = useState(''); 
  const [loading, setLoading] = useState(false); 

  const handleInputChange = (e) => {
    const { name, value } = e.target; 
    setCredentials(prev => ({ ...prev, [name] : value })); 
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault(); 
    setError(''); 
    setLoading(true); 
    try{
      const response = await publicApi.post('/api/auth/login', credentials); 
      
      if (response.status === 200){
        const { token, emailId } = response.data; 

        loginUser(token , emailId); 

        alert(`Welcome back, ${emailId}!`); 
        window.location.href = '/home';
      }
    } catch (err){
      console.error(err); 
      setError(err.response?.data?.message || 'Invalid email or password.'); 
    } finally {
      setLoading(false); 
    }
  };
  return (
    <div className="login-page">
      <h1>Login</h1>
      {error && <p style={{ color: '#ef4444', fontSize: '14px', textAlign: 'center' }}>{error}</p>}
      <form onSubmit={handleFormSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" required name="email" onChange={handleInputChange} value={credentials.email}/>
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" value={credentials.password} onChange={handleInputChange} required />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Verifying...' : 'Login'}
        </button>
      </form>
      <p className="signup-link">
        Don't have an account? <a href="#">Sign Up</a>
      </p>
    </div>
  )
}