import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './Navbar'
import Home from './Home'
import Footer from './Footer'
import {Link, BrowserRouter as Router, Routes , Route } from 'react-router-dom';
import Register from './Register'
import Login from './Login'
import  ProductPage  from './ProductPage'
import  AddProduct from './AddProduct'

function App() {
  
  const [productList, setProductList] = useState([]);
  const [login, setLogin] = useState(false);
  const [navName, setNavName] = useState("Guest User");
  const [cartCount, setCartCount] = useState(0);
  const [cartItem, setCartItem] = useState([]);
  const [editdata, setEditData] = useState({})
  const [reload, setReload] = useState(false)

      useEffect( ()=>{
        const fetchData = async() => {
            let response = await fetch('https://ecommbe-2ed5.onrender.com/api/v1/products');
            if(response.ok){
            let data = await response.json();
            setProductList(data);
          }
        }
        fetchData();
      }, [reload])

  return (
    <div>  
      <Navbar login={login} setLogin={setLogin} navName={navName} setNavName={setNavName} cartCount={cartCount} setCartCount={setCartCount}/>
      <Routes>
        <Route path='/register' element={<Register login={login} setLogin={setLogin} />} />
        <Route path='/login' element={<Login cartItem={cartItem} setCartItem={setCartItem} setCartCount={setCartCount} login={login} setLogin={setLogin} setNavName={setNavName} />}  />
        <Route path='/' element={<Home cartItem={cartItem} setCartItem={setCartItem} setCartCount={setCartCount} login={login} productList={productList} setProductList={setProductList}/>} />
        <Route path='/product/:id' element={<ProductPage editdata={editdata} setEditData={setEditData} productList={productList} setProductList={setProductList}/>}/>
        <Route path='/addproduct' element={<AddProduct setReload={setReload} editdata={editdata} setEditData={setEditData} productList={productList} setProductList={setProductList}/>}/>
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
      <Footer/>
    </div>
    
  )
}

export default App
