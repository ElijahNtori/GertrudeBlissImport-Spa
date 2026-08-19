function Login() {
  return (
    <main>
      <div className="container">
        <div className="auth-container">
          <div className="card">
            <h1>Sign In</h1>
            <p>Welcome back! Please sign in to your account.</p>
            <form>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="Enter your email" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" placeholder="Enter your password" />
              </div>
              <button type="submit" className="btn btn-primary">Sign In</button>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Login
