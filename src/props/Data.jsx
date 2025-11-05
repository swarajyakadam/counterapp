import React from 'react'
import Display from './Display'

function Data() {
    let name="swaraj"
    let email="swaraj@gmail.com"
  return (
    <>
    <div>
        <Display name={name} email={email} />
        <Display name={"shivshankar"} email={"merabhaaay@gmail.com"}/>
      
    </div>
    </>
  )
}

export default Data
