import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode"

function Login({login, setLogin, setNavName, setCartCount, cartItem, setCartItem}) {
  const navigate = useNavigate(); 
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState(""); 

  const handleLogin = async () =>{
    // console.log({email: email, password: password })
    const loginData = {email: email, password: password }
    try {
       let response = await fetch('https://ecommbe-2ed5.onrender.com/api/v1/users/login',{
        method: 'POST',
        headers: {
          "Content-Type" : "application/json"
        },
        body: JSON.stringify(loginData)        
       });
      //  console.log("loginData", loginData);            
            if(response.ok){
            let data = await response.json();
            localStorage.setItem("token", data.token)
            navigate('/')
            setLogin(!login);
             const payload = jwtDecode(data.token);
            // console.log("payload",payload);
            const navBarName = payload.username.charAt(0).toUpperCase() + payload.username.slice(1)
            setNavName(navBarName);
            setCartItem(data.userCart);
            setCartCount(data.userCart.length);            
          } else{
            let error = await response.json();            
            console.log("response", error.message)
            setErrorMsg(error.message)
          }          
          
    } catch (error) {
      console.log("Error in Login user", error.message);
    }
    setEmail("");
    setPassword("");
  }

  return (
    <div id="registerDiv">
      <h1 style={{color: "#863f05ff", marginBottom: "10px", textDecoration: "underline" }}>Login</h1> 
      <div >
        <form id="registerForm" action="" onSubmit={(e)=>e.preventDefault() }>          
          <label htmlFor="email">E-mail</label>
          <input type="text" id="email"  value={email} onChange={(e)=>setEmail(e.target.value)} />
          <label htmlFor="password">Password</label>
          <input type="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} />          
          <button type="submit" id="registerBtn" onClick={()=>handleLogin()}>Login</button> 
            { errorMsg ? <p id="errorMsg"> {errorMsg} </p> : ""}          
          <div id="linkLogin">
             Don't have a account? <Link to="/register" >Register</Link>
          </div>                   
        </form>       
      </div>          
    </div>
  );
}

export default Login;