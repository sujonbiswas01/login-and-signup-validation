import React from 'react'
import "./App.css";
import AuthForm from './components/AuthForm'
import { BrowserRouter, Route, Routes } from 'react-router';
import DashBoard from './components/DashBoard';

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<AuthForm/>}/>
        <Route path='/dashboard' element={<DashBoard/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App