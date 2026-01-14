import React, { useEffect, useState } from 'react';
import Products from '../Components/Product';
import { setProducts } from '../redux/productSlice';
import { useDispatch,useSelector } from 'react-redux';
import { productsData } from '../Mockupdata/data';

function Home() {
  const dispatch = useDispatch()
  const products = useSelector(state=>state.product) 

  useEffect(()=>{
    dispatch(setProducts(productsData))
  },[])
  const[searchQuery,setSearchQuery] =useState("")
  return (
    <>
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white flex flex-col items-center justify-center py-30 px-4 rounded-lg">
      
      {/* Main Heading */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4">
        Welcome to ShopHub
      </h1>

      {/* Subheading / Subtitle */}
      <p className="text-lg md:text-xl lg:text-2xl text-center mb-6">
        Discover amazing products at unbeatable prices
      </p>

      {/* Optional: Search bar */}
      <div className="flex w-full max-w-md">
        
        <input
  type="text"
  placeholder="Search for products..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  className="px-4 py-2 rounded-l-md text-white focus:outline-none w-full shadow-2xl "
/>

        <button className="bg-white text-purple-600 font-semibold px-4 py-2 rounded-r-md hover:bg-gray-100">
          Search
        </button>
      </div>

    </div>
    <div className='mt-10  mx-10'>
      <h1 className='text-2xl font-bold '>Categories</h1>
      <Products searchQuery={searchQuery}/>
    </div>
    </>
  );
 
}

export default Home;

