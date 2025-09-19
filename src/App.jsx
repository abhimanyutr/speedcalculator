
import { useState } from 'react'
import './App.css'

function App() {

  const[dist,setDist] = useState("");
  const[tim,setTime] = useState("");
  const[speed,setSpeed] = useState(null);


  const calculator =()=>{
    if(dist==="" || tim==="")
    {
      alert("PLaese Enter the distance and Time")
    }
    console.log(dist,tim);
    let speed = (dist/tim);
    console.log("Speed = "+speed);
    setSpeed(speed);
    

  }
 

  return (
    <>
    <div style={{display:"flex", justifyContent:"center"}}></div>
      <label htmlFor="">Distance</label>
      <input type="number" placeholder='Enter distance in km' 
       value={dist} onChange={(e) => setDist(e.target.value)}/><br /><br />
      <label htmlFor="">Time</label>
      <input type="number" placeholder='Enter time '
      value={tim} onChange={(e) => setTime(e.target.value)} />
      <button type='button' onClick={calculator}>Calculate</button>
      {
        speed !== null &&(
          <div className='mt-4 p-3'>
            <h1>Speed : {speed} ...</h1>
          </div>
        )
      }
    </>
  )
}

export default App
