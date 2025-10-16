import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Profile from './components/Profile.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>My name is Safe</h1>
      <p>This is my first React application!</p>
      <hr />
      <p>Welcome to my awesome website</p>
      <Profile />
    </>
  )
}

export default App
