import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");

  // 👉 Railway API URL
  const API_URL = "https://itemlab-production.up.railway.app/api/items";

  // GET items
  const fetchItems = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error("Error fetching items:", err));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // ADD item
  const addItem = async () => {
    if (!name) return;

    try {
      await fetch(API_URL, {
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
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };

  return (
    <div className="container">
      <h1>📦 Item Dashboard</h1>

      {/* TOTAL */}
      <div className="top-box">
        <div className="box">
          <p>Total Items</p>
          <h2>{items.length}</h2>
        </div>
      </div>

      {/* ADD */}
      <div className="add-section">
        <input
          placeholder="Enter item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addItem}>Add</button>
      </div>

      {/* LIST */}
      <div className="grid">
        {items.map(item => (
          <div key={item._id} className="card">
            <h3>{item.name}</h3>
            <p>💰 Rs. {item.price}</p>
            <p>📦 Qty: {item.quantity}</p>
            <p>🏷 {item.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;