import React from 'react'
import { Link } from 'react-router-dom'

function Login() {
  return (
     <div className="form-container">
      <h2>Login</h2>
      <form >
        <input type="email" placeholder="Email"  />
        <input type="password" placeholder="Password"  />
        
        <Link to='/Home'><button type="submit">Login</button></Link>
      </form>
      <p>
        Don’t have an account? <Link to='/' >Register</Link>
      </p>
    </div>
  )
}

export default Login