import React from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import CartPage from "./CartPage";
import ProductsPage from "./ProductsPage";


function App() {
//  return <h1 style={{ textAlign: "center", marginTop: "50px" }}>✅ React is working fine!</h1>;

 return (
     <BrowserRouter>
       <Routes>
         {/* Products page */}
         <Route path="/" element={<ProductsPage />} />

         {/* Cart page */}
         <Route path="/cart" element={<CartPage />} />
       </Routes>
     </BrowserRouter>
   );
 }



export default App;
