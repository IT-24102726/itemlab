import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");

  const fetchItems = () => {
    fetch("http://localhost:8080/api/items")
      .then(res => res.json())
      .then(data => setItems(data));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async () => {
    if (!name) return;

    await fetch("http://localhost:8080/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        price: 100,
        quantity: 1,
        category: "General"
      })
    });

    setName("");
    fetchItems();
  };

  return (
    <div className="container">
      <h1>📦 Item Dashboard</h1>

      <div className="top-box">
        <div className="box">
          <p>Total Items</p>
          <h2>{items.length}</h2>
        </div>
      </div>

      <div className="add-section">
        <input
          placeholder="Enter item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addItem}>Add</button>
      </div>

      <div className="grid">
        {items.map(item => (
          <div key={item._id} className="card">
            <h3>{item.name}</h3>
            <p>Rs. {item.price}</p>
            <p>Qty: {item.quantity}</p>
            <p>{item.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;