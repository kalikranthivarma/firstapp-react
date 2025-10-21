import React, {useState} from 'react'

export default function InputStoring() {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    function handleSubmit(){
        console.log(email,password)
    }
    function handleEmail(e){
      //  console.log(email.target.value)
      setEmail(e.target.value)
    }
    function handlePassword(e){
        setPassword(e.target.value)
    }
  return (
    <div>
        <input type="email"
        name="email"
        placeholder='enter your email' 
        onChange={handleEmail}/>
        <input type="password"
        name="password"
        placeholder='Enter your password'
        onChange={handlePassword} />
        <button onClick={handleSubmit}>Submit</button> 
    </div>
  )
}
