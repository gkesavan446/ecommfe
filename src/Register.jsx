import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register({login, setLogin}) {
  const navigate = useNavigate();
  // const handleClick = () => {
  // navigate('/');
  // setLogin(prev => !prev);
  // };

  const [username, setUsername ] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errorMsg, setErrorMsg] = useState(""); 

  const handleRegister = async () =>{
    // console.log({ username: username, email: email, password: password })
    const newUser = { username: username, email: email, password: password }
    try {
       let response = await fetch('https://ecommbe-2ed5.onrender.com/api/v1/users/register',{
        method: 'POST',
        headers: {
          "Content-Type" : "application/json"
        },
        body: JSON.stringify(newUser)        
       });
       console.log("newUser", newUser);
            if(response.ok){
            let data = await response.json();            
            console.log("data", data) 
            navigate('/login')           
          } else{
            let error = await response.json();            
            console.log("response", error.message) 
            setErrorMsg(error.message)          
          }
          
    } catch (error) {
      console.log("Error in register user", error.message);
    }
    setUsername("");
    setEmail("");
    setPassword("");
  }

  return (
    <div id="registerDiv">
      <h1 style={{color: "#863f05ff", marginBottom: "10px", textDecoration: "underline" }}>Register</h1> 
      <div >
        <form id="registerForm" action="" onSubmit={(e)=>e.preventDefault() }>
          <label htmlFor="uname" >Name</label>
          <input type="text" id="uname" value={username} onChange={(e)=>setUsername(e.target.value)} />
          <label htmlFor="email">E-mail</label>
          <input type="text" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <label htmlFor="password">Password</label>
          <input type="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} /> 
           { errorMsg ? <p id="errorMsg"> {errorMsg} </p> : ""}          
          <button type="submit" id="registerBtn" onClick={()=>handleRegister()}>Register</button>          
          <div id="linkRegister">
           Already have a account?  <Link to="/login" >Login</Link>
          </div>          
        </form>
        
      </div>    
    </div>
  );
}

export default Register;