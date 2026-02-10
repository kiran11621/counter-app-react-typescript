import { useState } from 'react'
import { FaLockOpen, FaRegCaretSquareLeft } from "react-icons/fa";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { FaArrowRotateRight } from 'react-icons/fa6';

function App() {
  const [counter, setCounter] = useState(0);
  const [showMessage, setMessage] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        height: "100vh",
      }}
    >
      <h1>{counter}</h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center"
        }}
      >
        <button onClick={()=> {setCounter(counter+1); setMessage(false);}}>+</button>
        <button onClick={()=> counter > 0 ? setCounter(counter-1) : setMessage(true)}>-</button>
        <button onClick={()=> setCounter(0)}><FaArrowRotateRight></FaArrowRotateRight></button>
      </div>
      
      {showMessage 
        ? <p>Count cannot be less than 0</p> 
        : null}
    </div>
  );
}

export default App
