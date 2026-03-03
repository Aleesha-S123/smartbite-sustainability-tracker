const express = require("express");
const app = express();
const cors = require("cors");
const pool = require("./db"); // Ensure you have a db.js file with your Postgres credentials

// MIDDLEWARE
app.use(cors());
app.use(express.json()); // Allows us to read req.body from frontend

// ==========================================
// ROUTES FOR SMART PANTRY
// ==========================================

// 1. CREATE: Add a new item to the pantry
app.post("/pantry", async (req, res) => {
  try {
    const { item_name, expiry_date } = req.body;
    const newItem = await pool.query(
      "INSERT INTO pantry (item_name, expiry_date, status) VALUES($1, $2, 'active') RETURNING *",
      [item_name, expiry_date]
    );
    res.json(newItem.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// 2. READ (ACTIVE): Get only items currently in the pantry
app.get("/pantry/active", async (req, res) => {
  try {
    const allItems = await pool.query(
      "SELECT * FROM pantry WHERE status = 'active' ORDER BY expiry_date ASC"
    );
    res.json(allItems.rows);
  } catch (err) {
    console.error(err.message);
  }
});

// 3. READ (STATS): Get ALL items (active + eaten + wasted) for the Dashboard
app.get("/pantry/stats", async (req, res) => {
  try {
    const allItems = await pool.query("SELECT * FROM pantry");
    res.json(allItems.rows);
  } catch (err) {
    console.error(err.message);
  }
});

// 4. UPDATE: Change status (Mark as 'consumed' or 'discarded')
app.put("/pantry/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // Expecting 'consumed' or 'discarded'
    
    const updateItem = await pool.query(
      "UPDATE pantry SET status = $1 WHERE id = $2",
      [status, id]
    );
    
    res.json("Status updated successfully!");
  } catch (err) {
    console.error(err.message);
  }
});

// 5. DELETE: Permanently remove an item if needed
app.delete("/pantry/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM pantry WHERE id = $1", [id]);
    res.json("Item deleted permanently.");
  } catch (err) {
    console.error(err.message);
  }
});

// ==========================================
// SERVER START
// ==========================================
app.listen(5000, () => {
  console.log("✅ Server is running on port 5000");
  console.log("🚀 Sustainability Tracker active.");
});