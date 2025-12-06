import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ProductPage({productList, setProductList, editdata, setEditData}) {
  const [productData, setProductData] = useState({});
  const {id} = useParams();
  const token = localStorage.getItem("token")
  const navigate = useNavigate();

    useEffect(()=>{
      const fetchProduct = async() =>{
        let response = await fetch(`https://ecommbe-2ed5.onrender.com/api/v1/products/${id}`, {
          method: 'GET',
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          }
        })
        if(response.ok){
          let data = await response.json()
          setProductData(data)
          // console.log(data);
        }
      }
      fetchProduct()
    },[])

    const handleEdit = async (product) => {
      setEditData(product);
      navigate('/addProduct')
    }

    const handleDelete = async(id) => {
      const token = localStorage.getItem("token")
        try {
          let response = await fetch(`https://ecommbe-2ed5.onrender.com/api/v1/products/${id}`,{
            method: 'DELETE',
            headers: {
              "Content-Type" : "application/json",
              Authorization: `Bearer ${token}`
            }            
          })
          if(response.ok){
            let data = await response.json()
            setProductList(prev => prev.filter(item => item._id !== id)) 
            console.log(data)
            navigate('/')
          }
        } catch (error) {
          console.log("Network Error", error.message);
        }
    }

  return (
    <div id="productPage">
     <h1 style={{color: "#863f05ff", marginBottom: "10px", textDecoration: "underline" }} >Product Details</h1>     
      <div>
          {
            <div id="productDetailCard">
                <h3>{productData.title}</h3>
                <img width="200" height="200" src={productData.image} alt={productData.title} />
                <p id="descrip">{productData.description?.slice(0, 30)}</p>
                <div id="priceratingstock">
                  <span>Price: {productData.price}</span>
                  <span>Rating: {productData.rating}</span>
                  <span>In Stock: {productData.stock}</span>
                </div>
                <div id="productBtn">
                  <button onClick={()=>handleEdit(productData)}>🖊️ Edit</button>
                  <button onClick={()=>handleDelete(productData._id)} >🗑️ Delete</button>
                </div>
            </div>
          }
      </div>
    </div>
  );
}


export default ProductPage;
