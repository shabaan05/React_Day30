import React, { useState } from 'react'

function welcome({greeting, age,flag}) {
    const[cnt, Setcnt] = useState(0)
    const[val, Setval] = useState("")
    // function HandleClick(){
    //     Setcnt(cnt+1)
    // }
  return (
    <div>
<h1>welcome home</h1>
<h2>greet: {greeting}</h2>
<h3>age: {age}</h3>
<input type="text" value={val} onChange = {(e) =>Setval(e.target.value) } />
<p>value is : {val}</p>
<button onClick = {() => Setcnt(cnt+1*2)} >click me</button>
<p>cnt: {cnt}</p>
<button onClick = {() => alert("hey there i am")}>click us</button>

<p>{flag ? <h2>hi i am shabaan and 21 yr old </h2>:<h2>hi i am matin 21 yr old</h2>}</p>
    </div>
  )
}

export default welcome