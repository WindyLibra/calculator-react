import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [result, setResult] = useState('');
  let number1, number2;
  let action;

  const numberClick = (e) => {
    document.getElementById('result').value += e;
  };

  const actionClick = (e) => {
    number1 = document.getElementById('result').value + " ";
    action = e;

    switch(e) {
      case 0:
        document.getElementById('result').value = "+ ";
        break;
      case 1:
        document.getElementById('result').value = "- ";
        break;
      case 2:
        document.getElementById('result').value = "* ";
        break;
      case 3:
        document.getElementById('result').value = "/ ";
        break;
    }
    
  };

  const equalClick = (action) => {
    number2 = document.getElementById('result').value.slice(2);

    switch(action) {
      case 0:
        document.getElementById('result').value = Number(number1) + Number(number2);
        break;
      case 1:
        document.getElementById('result').value = Number(number1) - Number(number2);
        break;
      case 2:
        document.getElementById('result').value = Number(number1) * Number(number2);
        break;
      case 3:
        document.getElementById('result').value = Number(number1) / Number(number2);
        break;
    }

  };

  const eraseClick = () => {
    document.getElementById('result').value = null;
  };

  return (
    <>
      <div className='calc'>
        <button onClick={() => numberClick(1)} className='button'>1</button>
        <button onClick={() => numberClick(2)} className='button'>2</button>
        <button onClick={() => numberClick(3)} className='button'>3</button>
        <button onClick={() => numberClick(4)} className='button'>4</button>
        <button onClick={() => numberClick(5)} className='button'>5</button>
        <button onClick={() => numberClick(6)} className='button'>6</button>
        <button onClick={() => numberClick(7)} className='button'>7</button>
        <button onClick={() => numberClick(8)} className='button'>8</button>
        <button onClick={() => numberClick(9)} className='button'>9</button>
        <button onClick={() => numberClick(0)} className='button'>0</button>

        <button onClick={() => actionClick(0)} className='button'>+</button>
        <button onClick={() => actionClick(1)} className='button'>-</button>
        <button onClick={() => actionClick(2)} className='button'>*</button>
        <button onClick={() => actionClick(3)} className='button'>/</button>
        <button onClick={() => eraseClick()} className='button'>~</button>
        <button onClick={() => equalClick(action)} className='button'>=</button>
        <br />
      </div>

      <input readOnly value={result} id='result'
        onChange={e => setResult(e.target.value)} 
        className='result' />
    </>
  )
}

export default App
