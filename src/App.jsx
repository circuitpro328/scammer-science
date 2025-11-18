import { useState } from 'react'
import Candle from './assets/Chair.jpg'
import './App.css'

function App() {
  return (
    <div className='Website'>
      <div className='Header'>
        Welcome to the Reiki Store!
      </div>
      <div className='Body'>
        We sell Reiki Candles!
      </div>
      <img src={Candle}/>
    </div>
  );
}

export default App
