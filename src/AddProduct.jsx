import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";


function AddProduct({productList, setProductList, editdata, setEditData, setReload}) {
  const navigate = useNavigate(); 
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
   const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
   const [image, setImage] = useState("");
  const [stock, setStock] = useState("");
   const [rating, setRating] = useState("");
 
  const [errorMsg, setErrorMsg] = useState(""); 

 useEffect(()=>{
   if(Object.keys(editdata).length !== 0){
    setTitle(editdata.title);
    setDescription(editdata.description);
    setPrice(editdata.price)
    setCategory(editdata.category)
    setImage(editdata.image)
    setStock(editdata.stock)
    setRating(editdata.rating)
  }
 }, [editdata])

  const handleAddProduct = async () =>{    
    const newProduct = {title, description, price, category, image, stock, rating}
    console.log({title, description, price, category, image, stock, rating})
    const token = localStorage.getItem("token")
    try {
       let response = await fetch('https://ecommbe-2ed5.onrender.com/api/v1/products',{
        method: 'POST',
        headers: {
          "Content-Type" : "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newProduct)        
       });                
          if(response.ok){
            let data = await response.json();
            console.log("added Data", data);
            const updatedList = [...productList, newProduct]
            setErrorMsg(data.message)
            setProductList(updatedList)
            navigate('/')
            setReload(prev => !prev)
          } else{
            let error = await response.json();            
            console.log("response", error.message)
            setErrorMsg(error.message)
          }          
          
    } catch (error) {
      console.log("Error in Login user", error.message);
    }
    setTitle("");
    setDescription("");
    setPrice("")
    setCategory("")
    setImage("")
    setStock("")
    setRating("")
  }

  const hadleEditProduct = async ()=>{
    const newProduct = {title, description, price, category, image, stock, rating}
    console.log({title, description, price, category, image, stock, rating})
     const token = localStorage.getItem("token")
    try {
       let response = await fetch(`https://ecommbe-2ed5.onrender.com/api/v1/products/${editdata._id}`,{
        method: 'PUT',
        headers: {
          "Content-Type" : "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newProduct)        
       });                
          if(response.ok){
            let data = await response.json();
            console.log("added Data", data);

            const updatedList = productList.map(product => product._id === editdata._id ? {...product, ...newProduct} : product)
            setErrorMsg(data.message)
            setProductList(updatedList)
            navigate('/')
          } else{
            let error = await response.json();            
            console.log("response", error.message)
            setErrorMsg(error.message)
          }          
          
    } catch (error) {
      console.log("Error in Login user", error.message);
    }
    setEditData({})
    setTitle("");
    setDescription("");
    setPrice("")
    setCategory("")
    setImage("")
    setStock("")
    setRating("")
  }

  return (
    <div id="registerDiv">
      <h1 style={{color: "#863f05ff", marginBottom: "10px", textDecoration: "underline" }}>
       {Object.keys(editdata).length !== 0 ? "EditProduct"  : "AddProduct"} 
        </h1> 
      <div >
        <form id="addProductDiv" action="" onSubmit={(e)=>e.preventDefault() }>          
          <label htmlFor="title">Title</label>
          <input type="text" id="title"  value={title} onChange={(e)=>setTitle(e.target.value)} />
          <label htmlFor="description">Description</label>
          <input type="text" id="description" value={description} onChange={(e)=>setDescription(e.target.value)} />
          <label htmlFor="price">Price</label>
          <input type="number" id="price"  value={price} onChange={(e)=>setPrice(e.target.value)} />
          <label htmlFor="category">Category</label>
          <input type="text" id="category" value={category} onChange={(e)=>setCategory(e.target.value)} /> 
          <label htmlFor="image">Image</label>
          <input type="text" id="image"  value={image} onChange={(e)=>setImage(e.target.value)} />
          <label htmlFor="stocks">Stock</label>
          <input type="number" id="stocks" value={stock} onChange={(e)=>setStock(e.target.value)} /> 
          <label htmlFor="ratings">Rating</label>
          <input type="number" id="ratings" value={rating} onChange={(e)=>setRating(e.target.value)} />
          { errorMsg ? <p id="errorMsg"> {errorMsg} </p> : ""}  
          {
            Object.keys(editdata).length !== 0 ?
             <button type="submit" id="registerBtn" onClick={()=>hadleEditProduct()}>Edit Product</button>
             : <button type="submit" id="registerBtn" onClick={()=>handleAddProduct()}>Add Product</button>
          }
          </form>       
      </div>          
    </div>
  );
}

export default AddProduct;