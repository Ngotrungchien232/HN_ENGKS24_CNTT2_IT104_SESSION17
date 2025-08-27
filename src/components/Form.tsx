import React, { useState } from "react";

const Form = () => {
  const [title, setTitle] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };
  return (
    <div style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Nhập nội dung"
        value={title}
        onChange={handleChange}
        style={{ padding: "8px", width: "200px", marginBottom: "10px" }}
      />
      <div>
        {title ? <p>{title}</p> : <p>Chưa có nội dung nào</p>}
      </div>
    </div>
  );
};
export default Form;
