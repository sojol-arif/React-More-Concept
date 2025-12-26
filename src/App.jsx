import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Singer from './Singer'
import Counter from './Counter'

function App() {
  const singers = [
    {id:1, name:'Dr. Mahfuz', age:68},
    {id:1, name:'Dr. Tashan', age:54},
    {id:1, name:'Akash Adnan', age:38}
  ]

  return (
    <>
      <h2>Coding Start</h2>

      {singers.map(singer => <Singer key={singer.id} singer={singer}></Singer>)}
      
      <Counter></Counter> 
      
    </>
  )

  /* Use State */

}

export default App
