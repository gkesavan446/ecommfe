import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Navbar({login, setLogin, navName, setNavName, cartCount, setCartCount}) {
  
  const navigate = useNavigate();  
  
   const handleLogout = () => {
     localStorage.removeItem("token"); 
    setLogin(prev => !prev);
    setNavName("Guest User");
    setCartCount(0);
    navigate('/')
  };


  return (
    <div className="" id="navbar">
      <div onClick={()=>navigate('/')} id="trendz">
        <h1>Trendz</h1>
        <p>Fashions and Electronics</p>
      </div>
      <div id="cartBtnDiv">
         {login ? <button id="cartBtn" onClick={()=>navigate('/addproduct')}>Add Product</button> : null}
        <button id="cartBtn">🛒Cart: {cartCount}</button>      
       <div id="guest">
          <img src="/download2.png" alt="" height="30" width="30" />
          <p id="username">{navName}</p> 
            {!login ? <button id="cartBtn" onClick={()=>navigate('/login')} >Login</button> :
             <button id="cartBtn" onClick={()=>handleLogout()} >Logout</button> }        
        </div>      
      </div>
    </div>
  )
}

export default Navbar