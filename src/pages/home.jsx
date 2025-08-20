import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
     <div className="home-container">
      <h1>Welcome Home!</h1>
      <p>You are successfully logged in.</p>
      <Link to='/Login'>
      <div className="logout-btn">
        Logout
      </div>
      </Link>
     
    </div>
  )
}

export default Home