import { useState } from "react";

function CountText() {
 
  const [text, setText] = useState("");


  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bài tập CountText</h2>

     
      <textarea
        placeholder="Nhập dữ liệu..."
        value={text}
        onChange={handleChange}
        rows={4}
        cols={40}
      />

     
      <p>Số ký tự: {text.length}</p>
    </div>
  );
}

export default CountText;
