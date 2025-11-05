import React, { useState } from 'react'

function Counter({value,increment}) {


    

  return (
    
    <div>
  
    <button onClick={()=>{increment(value)}}>plus {value}</button>
    </div>
    
  )
}

export default Counter
