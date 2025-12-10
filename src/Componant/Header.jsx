import React from 'react'
import { Link } from 'react-router-dom'
function Header() {
  return (
    <div>
      <nav className='bg-primary d-flex p-2 ps-3'>
        <div className='w-50'>
            <h1 className='text-white m-2'>
                <i className='bi bi-shop m-2'></i>
                  Products
            </h1>
        </div>
        <div className='w-50 text-end me-5 mt-2'>
            <Link className='btn btn-light me-4' to={'/add'}>Add Product</Link>
            <Link className='btn btn-light ms-4' to={'/view'}>View Product</Link>
        </div>
        </nav>
    </div>
  )
}

export default Header
