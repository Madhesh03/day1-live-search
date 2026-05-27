import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import SearchUsers from './SearchUsers'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SearchUsers/>
    </>
  )
}

export default App
