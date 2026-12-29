import { Link } from "react-router-dom";
import { useState } from "react";

export function Homepage(){
const [username,setusername]=useState("")
const [password,setpassword]=useState("")

const signup=async()=>{
    if (username == "") {

            alert("email should not be empty")
            return
        }
        if (password.length < 8) {
            alert("password should be greater than 8")
            return
        }
        let user = {
            username: username,
            password: password
        }
        try {
            const response = await fetch(
                "http://localhost:6785/user",
                {
                    method: "POST",
                    headers: {
                        "content-type": "application/json",
                    },
                    body: JSON.stringify(user),
                }
            );
            if (response.ok) {

                alert("signup completed")
                const data = await response.json();

            }
            else { alert("error") }
        }
        catch {
            alert("error")
        }
}

    return(
        <div>
            <div>
            <h1>Expense track</h1>
            <h2>sign up</h2>
            </div>
            <div>
              user name:<input type="text" onChange={e=>setusername(e.target.value)}></input><br/>
              password :<input type="password" onChange={e=>setpassword(e.target.value)}></input><br/>  
            </div>
            <div>
                <button onClick={signup}>submit</button> <button><Link to="/login">login</Link></button>
            </div>            
            
        </div>
    )
}