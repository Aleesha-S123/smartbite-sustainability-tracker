import React, { useState } from "react";
import axios from "axios";

const InputItem = () => {
  const [itemName, setItemName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const onSubmitForm = async (e) => {
    e.preventDefault();
    try {
      const body = { item_name: itemName, expiry_date: expiryDate, category: "General" };
      await axios.post("http://localhost:5000/items", body);
      window.location = "/"; // Refresh to show new item
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center">SmartBite Pantry</h1>
      <form className="d-flex mt-5" onSubmit={onSubmitForm}>
        <input 
          type="text" 
          className="form-control" 
          placeholder="Add food (e.g. Milk)"
          value={itemName}
          onChange={e => setItemName(e.target.value)}
        />
        <input 
          type="date" 
          className="form-control mx-2"
          value={expiryDate}
          onChange={e => setExpiryDate(e.target.value)}
        />
        <button className="btn btn-success">Add</button>
      </form>
    </div>
  );
};

export default InputItem;