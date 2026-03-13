import UserContextProvider from './context/UserContextProvider'
import { useState } from 'react''
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 

  return (
    < UserContextProvider>
      <h1>react with Chai and share is important</h1>
      <Login/>
      <Profile/>
    < UserContextProvider/>
  )
}

export default App
