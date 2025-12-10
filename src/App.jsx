import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import Header from './Componant/Header'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import AddProduct from './view-product/AddProduct'
import ViewProduct from './view-product/ViewProduct'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   
      <div>
        <BrowserRouter>
            <Header/>
            <div className='App'>
              <Routes>
                <Route path='/add' element={<AddProduct/>}/>
                <Route path='/view' element={<ViewProduct/>}/>
                <Route path='/edit/:id' element={<AddProduct/>}></Route>
              </Routes>
            </div>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
