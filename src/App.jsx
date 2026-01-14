import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/home";
import Signup from "./Pages/Signup";
import Cart from "./Pages/cart";
import Login from "./Pages/Login"
import Footer from "./Components/Footer";
import Checkout from "./Pages/checkout";
import Order from "./Pages/Order";
import ProtectedRoute from "./Components/ProtectedRoutes";
import ProductDetail from "./Components/Productdetail";
import PageNotfound from "./Components/PageNotfound";

function App() {
  return (
    <>
       <Navbar />
   <div className="pt-16 ">
    <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/product/:id" element={<ProductDetail />} />
       
       <Route path="/checkout" element={
    <ProtectedRoute>
      <Checkout />
    </ProtectedRoute>
  } />
  
  <Route path="/order" element={
    <ProtectedRoute>
      <Order />
    </ProtectedRoute>
  } />
   <Route path ="*" element={<PageNotfound/>}/>
      </Routes>
   </div>
      <Footer/>
    </>
  );
}
export default App;
