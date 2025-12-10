import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom';

function AddProduct() {
  const{register,handleSubmit,reset,setValue,formState:{errors}}=useForm();
  const {id}=useParams();
  const naviage=useNavigate();

  useEffect(()=>{
    if(id){
      axios.get(`http://localhost:5000/products/${id}`)
      .then((res)=>{
        for(let prop in res.data){
          setValue(prop,res.data[prop]);
        }
      });
    }else{
      reset();
    }
  },[]);

  function saveProduct(product){
    if(id===null || id===undefined){
      axios.post("http://localhost:5000/products",product)
      .then((res)=>{
        if(res.status===201){
          alert("Product details saved...!");
          reset();
        }
      })
      .catch((error)=>console.log(error.message));
    }
    else{
      axios.put(`http://localhost:5000/updateProduct/${id}`,product)
      .then((res)=>{
        if(res.status===200){
          alert("Product details update...!");
          reset();
          //navigate
          naviage('/view')
        }
      });
    }
  }

  return (
   
  <div className='d-flex justify-content-center'>
    <div className='w-50 border border-white mt-3 p-3'>
      {!id ?(
        <h1 className='text-center fs-3 text-white'>Add new product here...!</h1>
      ):(
        <h1 className='text-center fs-3 text-white'>Edit existing product here...!</h1>
      )
        
      }
      
      <form onSubmit={handleSubmit(saveProduct)}>
        <div className='mb-3'>
          <label htmlFor='prodName' className='text-white form-label fs-20'>Enter Product Name:</label>
          <input type="text" className='form-control' id='prodName' {...register("productName")}/>
        </div>
        <div className='mb-3'>
          <label htmlFor="desc" className='text-white from-label'>Enter Product Description:-</label>
          <input type="text"className='form-control' id='desc'{...register("description")} />
        </div>
        <div className='mb-3'>
          <label htmlFor="category" className='text-white from-label'>Enter Product Category:-</label>
          <input type="text" className="form-control" id="category" {...register("category")}/>
        </div>
        <div className='mb-3'>
          <label htmlFor="price" className='text-white form-label'>Enter ProductPrice:-</label>
          <input type="text" className='form-control' id='price' {...register("price")}/>
        </div>
        <div className='mb-3'>
          <label htmlFor="supp" className='text-white form-label'>Enter Supplier Name:</label>
          <input type="text" className='form-control' id="supp"{...register("supplier")} />
        </div>
        <div>
          <label htmlFor="stock" className='text-white from-check-label me-4'>Is product in stock</label>
          <input type="checkbox" className='form-check-input' id="stock" {...register("inStock ")}/>
        </div>
        <div className='text-center'>
          <button type='submit' className='btn btn-success w-25'>Submit</button>
        </div>

      </form>

    </div>

   </div>
  )
}

export default AddProduct
