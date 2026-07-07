import Navbar from './components/Navbar'
import { Routes,Route} from 'react-router-dom'
import Home from "./components/Home"
import Practicing from "./components/Practicing"
import './App.css'

function App() {

  return (
    <>
<Navbar/>
<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/practicing" element={<Practicing/>}/>
</Routes>
    </>
  )
}

export default App
