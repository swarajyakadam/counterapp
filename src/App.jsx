import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Data from './props/Data'
import Counter from './Component/Counter'
function App() {
  let[count, setcount]=useState(0)
    

    function increment(num){

        setcount(count+num);
 
    }
  return (
    <>
      
          <h1>{count}</h1>
       <Data></Data>
       <Counter  value={1} increment={increment}/>
        <Counter  value={5} increment={increment}/>
         <Counter  value={10} increment={increment}/>
       
    </>
  )
}

export default App
