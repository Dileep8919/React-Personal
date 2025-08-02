import { useState } from 'react'

function App() {
  const [value, setValue] = useState(initialValue)
  // value -> Current state value, setValue -> Function to update it, 
  // initialValue -> Starting value(can be string, number, object, array)
  return (
    <>
      Hello world!
    </>
  )
}

export default App