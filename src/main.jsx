import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Homepage } from '../pages/Homepage'
import { Loginpage } from '../pages/Loginpage'
import { Expense } from '../pages/Expense'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/login' element={<Loginpage/>}/>
      <Route path='/expense/:id' element={<Expense/>}/>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
