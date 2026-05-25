import './LoginPage.css'

export function LoginPage() {
  return (
    <div className="login-page">
      <h1>Login</h1>
      <form>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" required />
        </div>
        <button type="submit">Login</button>
      </form>
      <p className="signup-link">
        Don't have an account? <a href="#">Sign Up</a>
      </p>
    </div>
  )
}