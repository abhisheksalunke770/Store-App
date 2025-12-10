import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';

function ViewProduct() {

  const[product,setProduct]=useState([]);
  useEffect(()=>{
    axios.get('http://localhost:5000/products')
    .then(
        response=>
          setProduct(response.data))
          
          .catch(
        error=>console.log(error.message)
      )

  },[])
 

//Delete Product
function deleteProduct(id){
  axios.delete(`http://localhost:5000/products/${id}`)
  .then(response=>{
    if(response.status===200){
      window.location.reload();
    }

  }
  )
  .catch(error=>console.log(error));
}


  return (
    <div className='pt-2'>
      <h1 className='text-center text-white fs-3 text-warning'>
        All Product of a Store..! &nbsp;
        <i className='bi bi-shop-window'></i>
      </h1>
      <table className='bg-white table table-hover'>
        <thead>
          <tr>
          <th>ID</th>
          <th>Product Name</th>
          <th>Description</th>
          <th>Category</th>
          <th>Price</th>
          <th>Supplier Name</th>
          <th>Is Availabel</th>
          <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            product.map(
              (prod,index)=><tr key={index}>
                <td>{prod.id}</td>
                <td>{prod.productName}</td>
                <td>{prod.description}</td>
                <td>{prod.category}</td>
                <td>{prod.price}</td>
                <td>{prod.supplier}</td>
                <td>
                  <input type="checkbox" defaultChecked={prod.inStock} className='form-check-input'/>
                </td>
                <td>
                  <button className='btn text-danger' onClick={()=>deleteProduct(prod.id)}><i className='bi bi-trash3-fill'></i></button>
                  <Link className='btn text-primary' to={`/edit/${prod.id}`}><i className='bi bi-pen-fill'></i></Link>
                </td>
              </tr>
            )
          }
        </tbody>

      </table>

    </div>
    
  )
}

export default ViewProduct
