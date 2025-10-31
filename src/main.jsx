import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Route, RouterProvider, createBrowserRouter, createRoutesFromElements} from 'react-router-dom'
import Photos from './Photos.jsx'
import Posts from './Posts.jsx'
import Tasks from './Tasks.jsx'
import ToDoList from './ToDoList.jsx'
import Table from './Table.jsx'

const router=createBrowserRouter(
   createRoutesFromElements(
    <Route path='/' element={<App/>}>
      <Route path='photos' element={<Photos/>}/>
      <Route path='posts' element={<Posts/>}/>
      <Route path='tasks' element={<Tasks/>}/>
      <Route path='todolist' element={<ToDoList/>}/>
      <Route path='table' element={<Table/>}/>
    </Route>

    
   )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
