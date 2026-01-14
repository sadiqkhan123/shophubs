import React, { useEffect, useState } from "react";
import { productsData } from "../Mockupdata/data";
import Categories from "./Categories";
import ProductCard from "./ProductCard";
import {useDispatch,useSelector} from "react-redux"
import { setProducts } from "../redux/productSlice";

const Products = ({ searchQuery }) => {

  const dispatch =useDispatch();
  const products =useSelector((state)=>state.products.products)

  useEffect(()=>{
       dispatch(setProducts(productsData))
  },[dispatch])
 
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter((item) => {
    const categoryMatch =
      selectedCategory === "All" || item.category === selectedCategory;
      
    const searchMatch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

        
    return categoryMatch && searchMatch;
  });
  

  return (
    <>
      <Categories setSelectedCategory={setSelectedCategory} />
      <ProductCard products={filteredProducts} />
    </>
  );
};

export default Products;
