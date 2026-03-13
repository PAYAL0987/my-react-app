import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const[counter, setCounter] = useState(15)

 // let counter = 15

  const addValue = () => {
    console.log("clicked", counter);
   counter = counter + 1
   setCounter = [counter]
  }


  const removeValue = () => {
    setCounter(counter - 1)
  }

  
  return (
    <>
<h1>cahi or code</h1>
<h2> counter value:5 </h2>
<button  onClick={addValue}> add value</button>
</br>
   <button onclick={remove value}> remove value</button>   

   </>
  )
}

export default App