import { useState, useRef } from 'react'
import './App.css'
import styled from "styled-components";

function App() {
  
  const [time,setTime] = useState(0);
  let timeRef = useRef(null);
  
  function startTimer() {
    timeRef.current = setInterval(()=>{
      setTime(time => time+1);
    },1000);
  }

  function stopTimer() {
    clearInterval(timeRef.current);
    timeRef.current = null;
  }

  function resetTimer() {
    stopTimer();
    setTime(0);
  }
  return (
   <Wrapper className=''>
    <div className='one'>
    <h1 className='heading'>StopWatch : <span>{time} seconds</span></h1>
    <div className='two'>
   
    <button className="btn"onClick={startTimer}>Start</button>

    <br />
    <br />
    <button className="btn btn1" onClick={stopTimer}>Stop</button>

    <br />
    <br />
    <button className="btn btn2"onClick={resetTimer}>Reset</button>
   </div>
   </div>
    </Wrapper>
  )
}
const Wrapper = styled.div`

  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #23588d, #f49f29); /* subtle gradient */
  font-family: Arial, sans-serif;

  span{
    color:#f42929;
  }
  .heading{
    font-family: 'poppins',sans-serif;
    font-weight: 800;
    font-size: 2rem;
  }
  .one{
    border: 2px solid beige;
    background-color: beige;
    border-radius: 10px;
    padding: 15px;
    justify-content: center;
  }
  .two{
     display: flex;
  justify-content: center;
  gap: 15px; /* space between buttons */
  margin-top: 30px;
  }
  .btn{
     background-color: #4caf50;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s ease;
  
  &:hover {
    background-color: #45a049;
  }

  &:active {
    transform: scale(0.98);
  }
  }
  .btn1{
    background-color: #dd9133;
     &:hover {
    background-color: #f98e0c;
  }
  }
  .btn2{
    background-color: #6a11f0cb;
     &:hover {
    background-color: #6a11f0;
  }
  }
`;
export default App
