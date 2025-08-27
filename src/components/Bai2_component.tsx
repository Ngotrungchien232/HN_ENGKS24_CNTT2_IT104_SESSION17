
import React, { useState } from "react";
 // khởi tạo state với userState 
    type product = {
        id: number
        name: string
        Price: number
        Quantity: number
    }
 

export default function Bai2_component() {
    // khởi tạo State product 
    const [product] = useState<product> ({
        id: 1,
        name: "coca",
        Price: 1000,
        Quantity: 10
    })
  return (
    <div>
         <div style={{ margin: "20px" }}>
      <h2>Thông tin sản phẩm</h2>
      <p><b>Id:</b> {product.id}</p>
      <p><b>Name:</b> {product.name}</p>
      <p><b>Price:</b> {product.Price} $</p>
      <p><b>Quantity:</b> {product.Quantity}</p>
    </div>
    </div>
  )
}
