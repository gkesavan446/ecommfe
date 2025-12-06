import { useState } from "react";
import { Commet } from "react-loading-indicators";
import { useNavigate } from "react-router-dom";


function Home({productList, setCartCount, login, cartItem, setCartItem}) {

  const [cartArr, setCartArr] = useState([]);
  const navigate = useNavigate() 

  const addToCartGuest = (e, item) =>{ 
    e.stopPropagation();
    const inCart = cartArr.find((prod) => prod._id === item._id)
    // console.log(inCart);
      if(item.stock != 0){
         if(inCart){
          alert("Product is already added to your cart")
        } else{
          const updatedArr= [...cartArr, item] 
          setCartArr(updatedArr)   
          setCartCount(updatedArr.length);    
        } 
      } else{
        alert("Sorry Currently this product is 'OUT OF STOCK'")
      }  
  }

   const addToCartUser = async (e,item) =>{
     e.stopPropagation();
    // console.log("cartItem", cartItem);
    let token = localStorage.getItem('token');
      const alreadyAdded = cartItem.find((prod) => prod.productId === item._id)
      console.log("alreadyAdded",alreadyAdded )
      if(item.stock != 0){
         if(alreadyAdded){
          alert("Product is already added to your cart")
        }else{
        const newCartItem = { "productId": item._id , "quantity": 1 }
        const updatedCart = [...cartItem, newCartItem] 
        setCartItem(updatedCart)   
        setCartCount(updatedCart.length); 
        try {
        let response = await fetch('https://ecommbe-2ed5.onrender.com/api/v1/users/cart',{
          method: 'POST',
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`            
          },
          body: JSON.stringify({cart: updatedCart})
        })
        if(response.ok){
          let data = await response.json();
          console.log("After post to cart", data)
        }
      } catch (error) {
          console.log("Error in adding product to cart", error.message);
      }
      }
              
      } else{
         alert("Sorry Currently this product is 'OUT OF STOCK'") 
      } 

      
  }

  const handleProduct = (e,item) =>{
    e.stopPropagation();
    if(login){
      navigate(`/product/${item._id}`)
    }    
  }


  return (
    <div id="home">
      <div id="productList">
        {
        productList && productList.length ?
         (
         productList?.map((item)=>(
          <div onClick={(e)=>handleProduct(e, item)} id="productCard" key={item._id}>                    
            <div id="stock">
               <span >{item.stock != 0 ? "In Stock" : "Out of Stock"}</span>
            </div>
            <img width="200px" height="200px" src={item.image} alt={item.title} />
            <div id="titleDiv">
            <h3>{item.title}</h3>
            <h5>{item.description.slice(0, 30)}</h5>
            </div>
            <div id="priceRating">
              <p>Price: ₹{item.price}</p>
              <p>Ratings: {item.rating}</p>
            </div>
            <div id="addCartDiv">
              {
                login ? <button onClick={(e)=>addToCartUser(e, item)} id="addCart">Add to Cart</button> :
                <button onClick={(e)=>addToCartGuest(e, item)} id="addCart">Add to Cart</button> 
              }               
            </div>                    
          </div>
        ))
      )  : <div id="loading"><Commet  color={["#e9ec0aff","#327fcd", "#cd32cd", "#cd8032"]} /></div>}
      </div>
    </div>
  );
}

export default Home;
