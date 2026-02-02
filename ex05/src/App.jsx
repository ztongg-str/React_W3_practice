// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function TodoItem(){
  return <li>A single task</li>
}
function App() {
  // const [count, setCount] = useState(0)

  return (
    <div>
      <ul>
        {/* Call TodoItem here */}
        <li>{TodoItem()}</li>
        <li>{TodoItem()}</li>
        <li>{TodoItem()}</li>
        <li>{TodoItem()}</li>
      </ul>
    </div>
  )
}

export default App
