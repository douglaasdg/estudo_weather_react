import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Header from './components/Header/Header'
import Home from './pages/Home/Home'
import CityDatail from './pages/CityDatail/CityDatail'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/city/:id' element={<CityDatail />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
