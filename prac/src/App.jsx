import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [num1, setNum1] = useState(0)
  const [num2,setNum2]= useState(0)
  const [sum,setSum]=useState(0)
  

  const handleChange1=(e)=>{
     setNum1(Number(e.target.value));
   
  }
   const handleChange2=(e)=>{
     setNum2(Number(e.target.value));
   
  }
  const handleSum=()=>{
    setSum(Number(num1+num2));
  }
  

  return (
    <>
    <label>
      Num#1:
     <input type="number" onChange={handleChange1} />
     </label>
     <br/>
      <label>
      Num#2:
     <input type="number" onChange={handleChange2} />
     </label>
     <br/>
     <button type="submit" onClick={handleSum} >Sum: </button>
     <p>{sum}</p>
    </>
  )
}

export default App
