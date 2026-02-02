import { useState } from 'react'

import './App.css'

function App() {
  const [list, setList] = useState(["Task 1", "Task 2"])

  const deleteTask = (index) => {
    //filter the list here
    setList(list.filter( (_,i) => i !== index ))
  }
}

export default App
