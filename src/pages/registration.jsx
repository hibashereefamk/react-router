import React from 'react'
import { Link } from 'react-router-dom'

function Registration() {
  return (
     <div className="form-container">
      <h2>Create Account</h2>
      <form >
        <input type="text" placeholder="Full Name"  />
        <input type="email" placeholder="Email"  />
        <input type="password" placeholder="Password"  />
        
        <Link to='/Login'><button type="submit">Register</button></Link>
      </form>
      <p>
        Already have an account? <Link to='/Login'>Login</Link>
      </p>
    </div>
  )
}

export default Registration