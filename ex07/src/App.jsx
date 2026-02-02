// import { useState } from 'react'

import { useState } from 'react'
import './App.css'


function App() {
  // const [text, setText] = useState("")  
  const [text, setText] = useState("Enter your name")
  return (
    <div>
      <input type="text"  value={text} onChange ={(e) => setText(e.target.value)}/>
      <p>You are typing: {text}</p>
      
    </div>
  )
}

export default App
