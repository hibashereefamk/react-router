
import './App.css'
import {BrowserRouter,Route,Routes,Link} from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/home'
import Registration from './pages/registration'

function App() {
  

  return (
  
    <BrowserRouter>
    <Routes>
      <Route path='/Home' element={<Home/>} />
      <Route path='/Login' element={<Login/>} />
      <Route path='/' element={<Registration/>} />
      
    </Routes>
    </BrowserRouter>
  
  )
}

export default App