// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import {  useState } from 'react'
import './App.css'

function App() {
  const [list] = useState(["Eat","Sleep", "Code"]);

  
  return (
    <ul>
      {/* Map through list here */}
      {list.map((item, index) =>(
        <li key ={index}>{item}</li>))}
    </ul>
  )
}


export default App