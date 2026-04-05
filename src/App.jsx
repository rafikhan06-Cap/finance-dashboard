import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Insights from './pages/Insights'
import "./App.css"
import { useSelector } from 'react-redux'

function App() {
  const darkMode = useSelector((state) => state.ui.darkMode)
  return (
    <div className={darkMode ? "app dark" : "app"}>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Dashboard/>}/>
      <Route path='/transactions' element={<Transactions/>}/>
      <Route path='/insights' element={<Insights/>}/>
    </Routes>
</div>
)
}

export default App
