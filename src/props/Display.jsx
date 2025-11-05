import React from 'react'

function Display(props) {
  return (
    <>
    <div>
       <h1>my name is {props.name}</h1> 
       <h2>my email is {props.email}</h2>
    </div>
    </>
  )
}

export default Display
