import { useState } from "react"

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
    </>
  )
}

export default App