import React, { useState } from 'react'

export default function Bai1_component() {
    // khởi tạo state với userState 
    const [name] = useState("nguyen van a ")
  return (
    <div style={{textAlign: "center", marginTop: "40px"}}>
        {/* truy cập và hiển thị ra phần tử ra ngoài màn hình  */}
        <h2>họ và tên: {name}</h2>
    </div>
  )
}
