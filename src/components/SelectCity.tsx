import { useState } from "react";

function SelectCity() {

  const [city, setCity] = useState("");


  const cities = ["Hà Nội", "bắc giang", "bắc bling"];


  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bài tập Select Thành phố</h2>

      <label>
        Thành phố:{" "}
        <select value={city} onChange={handleChange}>
          <option value="">-- Chọn thành phố --</option>
          {cities.map((c, index) => (
            <option key={index} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

     
      {city && <p>Thành phố: {city}</p>}
    </div>
  );
}

export default SelectCity;
