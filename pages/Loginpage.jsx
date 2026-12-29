import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function Loginpage(){

  const nav=useNavigate()
const [username,setusername]=useState("")
const [password,setpassword]=useState("")
const login=async()=>{
    let user={
            username:username,
            password:password
        }
        try{
       const response=await fetch(
      "http://localhost:6785/login",
      {
        method:"POST",
        headers:{
          "content-type":"application/json",
        },
        body:JSON.stringify(user),
      }
    );
        if(response.ok){
       
  
        const data = await response.json();
         nav(`/expense/${data._id}`)
      localStorage.setItem("id",data._id)
      alert("login sucessful")
      console.log(data)

     


    }
     else{ alert("error")}
    }
    catch{
       alert("error")
    }
}
    return(
        <div>
            <div>
            <h1>Expense track</h1>
            <h2>log in</h2>
            </div>
            <div>
              user name:<input type="text" onChange={e=>setusername(e.target.value)}></input><br/>
              password :<input type="password" onChange={e=>setpassword(e.target.value)}></input><br/>  
            </div>
            <div>
                 <button onClick={login}>login</button> 
            </div>     
        </div>
    )
}