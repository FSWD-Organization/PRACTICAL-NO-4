import { useState } from 'react'

function LoginForm() {
  // State for input values
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  
  // State for error messages
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault() // Prevent page reload
    
    // Reset errors
    setEmailError('')
    setPasswordError('')
    
    // Validation flags
    let isValid = true
    
    // Validate email (not empty)
    if (email.trim() === '') {
      setEmailError('Email is required')
      isValid = false
    }
    
    // Validate password (minimum 6 characters)
    if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters')
      isValid = false
    }
    
    // If all validations pass
    if (isValid) {
      alert('Login Successful! ✅')
      // Clear form
      setEmail('')
      setPassword('')
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        
        <form onSubmit={handleSubmit}>
          {/* Email Input */}
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={emailError ? 'error-input' : ''}
            />
            {/* Show error message if exists */}
            {emailError && <span className="error-text">{emailError}</span>}
          </div>

          {/* Password Input */}
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={passwordError ? 'error-input' : ''}
            />
            {/* Show error message if exists */}
            {passwordError && <span className="error-text">{passwordError}</span>}
          </div>

          {/* Login Button */}
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginForm