import { useState, useCallback, useEffect ,useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 const [length, setLength] = useState(8)
 const  [numberAllowed, setLengthAllowed] = useState(false);
 const [charAllowed, SetCharAllowed] = useState(false)
  const [password, setPassword] = useState("")
 


  //useRef hook
  const passwordRef = useRef(null)



  const passwordGenertor = useCallback(() =>{
   let pass = ""
   let str =  "sbndhdksjidmidhmdishdbdfnfjfjdfldjfdhffndijim"
   if(numberAllowed) str += "0123456789"
   if(charAllowed) str += "123456789"

   for (let i = 0; i <= length; i++){
    let char =Math.floor(Math.random() * str.length + 1)
    pass = str.charAt(char)

   }
setPassword(pass)
   useEffect(() =>, [length, numberAllowe , charAllowed, passwordGenertor])

  // [length, numberAllowed, charAllowed, setPassword])
  }
  return (
    <>

<div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-50 bg-gray-700'></div>
<h1 className='text-white text-center'>Password generator</h1>
<div className='className=flex shadowround-lg overflow-hidden mb-4"'></div>
<input type="text"
value ={password}
className='outline-none w-full py-1 px3'
placeholder='password'
readOnly />
<button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>cpoy</button>

      <div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range" name=""
            min ={6}
            max ={100}
            value={length}
            className='cursor-pointer'
            onChange={() => {setLength(else.target.value)}}
             />
             <label>Length: {}length</label>
          </div>
          <div  className='flex items-center gap-x-1'>
            
            <input 
            type="checkbox"
            defaultChecked={numberAllowed} 
            id="numberInput"
            onChange={} => {
              SetNumerAllowed((prev) => (!prev);)
             }/>
          </div>
        </div>
        <label htmlFor='CharacterInput'>Characters</label>
          <div  className='flex items-center gap-x-1'>
            
            <input 
            type="checkbox"
            defaultChecked={numberAllowed} 
            id="numberInput"
            onChange={} => {
              SetNumerAllowed((prev) => (!prev);)
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
