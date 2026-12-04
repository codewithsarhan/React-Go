

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header';
import MainContent from './components/MainContent';
import Home from './pages/Home';
import Experience from './pages/Experience';
import About from './pages/About';


function App() {
  return (
    <>

<BrowserRouter>

<Header/> 

<Routes>

<Route path='/home' element={<Home/>} />
<Route path='/about' element={<About/>} />
<Route path='/experience' element={<Experience/>} />

</Routes>

</BrowserRouter>

     
    <div>
      <MainContent />
    </div>

    </>
  )
}

export default App
