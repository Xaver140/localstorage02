import { useState } from "react";

export default function App() {
  const [value, setValue] = useState("");

  const saveToLocalStorage = () => {
    localStorage.setItem("myValue", value);
    alert("Mentve");
  };

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        placeholder="Írj ide"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button onClick={saveToLocalStorage}>
        Mentés
      </button>
    </div>
  );
}
