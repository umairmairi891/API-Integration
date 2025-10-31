import { useEffect, useState } from 'react'

import './App.css'
import Posts from './Posts';
import Photos from './Photos';
import ToDoList from './ToDoList';
import Tasks from './Tasks';
import Header from './Header';
import { Outlet } from 'react-router-dom';
import Footer from './Footer';

function App() {

  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default App
