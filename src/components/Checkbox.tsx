import { useState } from "react";

function Checkbox() {
 // lưu dsach sở thích 
  const [hobbies, setHobbies] = useState<string[]>([]);

  //dsach checkbox
  const options = ["Đi chơi", "Code", "Bơi lội", "Nhảy dây"];

  // xử lý bỏ tích hoặc tích 
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Nếu checkbox được tick thì thêm vào mảng ngược lại thì bỏ ra
    if (e.target.checked) {
      setHobbies([...hobbies, value]);
    } else {
      setHobbies(hobbies.filter((item) => item !== value));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bài tập Checkbox</h2>

      <p>Sở thích: {JSON.stringify(hobbies)}</p>

     
      {options.map((opt, index) => (
        <label key={index} style={{ display: "block" }}>
          <input
            type="checkbox"
            value={opt}
            checked={hobbies.includes(opt)}
            onChange={handleChange}
          />
          {opt}
        </label>
      ))}
    </div>
  );
}

export default Checkbox;
