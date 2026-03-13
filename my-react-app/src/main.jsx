import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

function myApp(){
  return (
    <div>
      <h1> Custom App |chai</h1>
    </div>
  )
}

//const reactElement  = {
  //   type: 'a',
    // props: {
      //  href: 'https://google.com',
        //target: '_blank'
     //},
     //children: 'Click me to visit google'
//}
const anotherElements ={
  <a href="https://google.com" target="_blank">vist google</a>
}
const anotherElements = "chai aur react"

const reactElement = Recat.createElements:{
  'a',
  {href:'https://google.com',traget:'_blank'},
  'click me to visit me google'
  anotheruser
}


RecatDom.createRoot(document.getElementById('root')).render(reactElements){

}
 

reactElement
}