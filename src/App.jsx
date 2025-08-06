import React, { useState } from 'react'
import './App.css'
import Navbar from './Navbar.jsx'; 
import Course from './assets/Course.jsx';
import Footer from './Footer.jsx';
import HTML from './assets/HTML.jpg';
import CSS from './assets/CSS.jpeg';
import JS from './assets/JS.jpeg';
import CourseList from './CourseList.jsx';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <CourseList />
    </>
  ); 
}

export default App;
