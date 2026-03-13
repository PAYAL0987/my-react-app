import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import User from './components/User/User.jsx'
import Github, { githubInfoLoader } from './components/Github/Github.jsx'


//const router = createBrowserRouter({
  //{
    //path:'/'
    //element : <Layout/>,
   // children: [
     // {
       // path:""
        //element :<home/>
      //},
      //{
        //path : "about"
        //element : < About/>
     // }
      //{
        //path : "contact"
        //element : < Contact/>
   // ]
  //}
//})

const router = createBrowserRouter(
  createRouterFromElements(
    <Router path='/' element={<Layout/>}>
       <Router path='/' element={<About/>}>
        <Router path='/' element={<Contact/>}>
        </Router>
      </Router>
    </Router>
  )
)

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
