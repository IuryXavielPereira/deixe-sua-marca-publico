import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Home, Create } from './pages'

function App() {

  return (
    <div className='page'>
      <Router>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/create' element={<Create />}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
