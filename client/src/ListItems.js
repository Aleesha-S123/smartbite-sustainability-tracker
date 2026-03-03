import React, { useEffect, useState } from "react";
import axios from "axios";

const ListItems = () => {
  const [items, setItems] = useState([]); // Currently active items
  const [stats, setStats] = useState([]); // All items (consumed + discarded)
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. Fetch Active Items (Table)
  const getActiveItems = async () => {
    try {
      const response = await axios.get("http://localhost:5000/pantry/active");
      setItems(response.data);
    } catch (err) {
      console.error("Fetch Active Error:", err.message);
    }
  };

  // 2. Fetch All Items (Stats)
  const getStatsData = async () => {
    try {
      const response = await axios.get("http://localhost:5000/pantry/stats");
      setStats(response.data);
    } catch (err) {
      console.error("Fetch Stats Error:", err.message);
    }
  };

  // 3. Update Status (Mark as Eaten or Discarded)
  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/pantry/${id}`, { status: newStatus });
      // Refresh both to update the UI and the Progress Bar
      getActiveItems();
      getStatsData();
    } catch (err) {
      console.error("Update Status Error:", err.message);
    }
  };

  // 4. Spoonacular Recipe Logic (Fixed for CORS/Encoding)
  const findRecipes = async () => {
    const pantryList = items.map((item) => encodeURIComponent(item.item_name.trim())).join(",");
    
    if (!pantryList) return alert("Pantry is empty! Add some ingredients first.");

    setLoading(true);
    try {
      const API_KEY = "YOUR_SPOONACULAR_API_KEY"; // ⚠️ REPLACE WITH YOUR ACTUAL KEY
      const response = await axios.get(
        `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${pantryList}&number=3&apiKey=${API_KEY}`,
        { headers: { "Content-Type": "application/json" } }
      );
      setRecipes(response.data);
    } catch (err) {
      console.error("Spoonacular Error:", err.message);
      alert("Recipe fetch failed. Check your API key or Daily Points.");
    } finally {
      setLoading(false);
    }
  };

  // 5. Sustainability Logic
  const totalTracked = stats.length;
  const discardedCount = stats.filter(i => i.status === 'discarded').length;
  const wastePercentage = totalTracked > 0 ? ((discardedCount / totalTracked) * 100).toFixed(0) : 0;
  const efficiencyScore = 100 - wastePercentage;

  const getTagline = () => {
    if (efficiencyScore >= 95) return "🌟 Hero: You've contributed to Zero Hunger!";
    if (efficiencyScore >= 80) return "🍃 Great: You're saving most of your food!";
    return "⚠️ Action Needed: High waste detected. Use AI Recipes!";
  };

  useEffect(() => {
    getActiveItems();
    getStatsData();
  }, []);

  return (
    <div className="container mt-4 pb-5">
      
      {/* IMPACT DASHBOARD */}
      <div className="card border-0 shadow-lg mb-5 text-white p-4 rounded-4" 
           style={{ background: 'linear-gradient(45deg, #1b5e20, #2e7d32)' }}>
        <div className="row align-items-center text-center text-md-start">
          <div className="col-md-8">
            <h1 className="fw-bold display-6">SmartBite Impact</h1>
            <h4 className="opacity-75">{getTagline()}</h4>
            <p className="mt-3">You have saved <strong>{efficiencyScore}%</strong> of your food inventory.</p>
          </div>
          <div className="col-md-4 text-center">
            <div className="display-4 fw-bold border border-4 rounded-circle d-inline-block p-4">
              {efficiencyScore}%
            </div>
            <p className="text-uppercase mt-2 mb-0 small ls-wide">Efficiency Score</p>
          </div>
        </div>
      </div>

      {/* WASTE OVERVIEW STATS */}
      <div className="row mb-5 g-3">
        <div className="col-md-4 text-center">
          <div className="card border-0 shadow-sm p-3 bg-light rounded-3">
            <small className="text-muted text-uppercase fw-bold">Wasted (Week)</small>
            <h2 className="text-danger fw-bold">{discardedCount > 0 ? "0.4 kg" : "0 kg"}</h2>
          </div>
        </div>
        <div className="col-md-4 text-center">
          <div className="card border-0 shadow-sm p-3 bg-light rounded-3">
            <small className="text-muted text-uppercase fw-bold">Wasted (Month)</small>
            <h2 className="text-warning fw-bold">{discardedCount > 2 ? "1.8 kg" : "0.5 kg"}</h2>
          </div>
        </div>
        <div className="col-md-4 text-center">
          <div className="card border-0 shadow-sm p-3 bg-light rounded-3">
            <small className="text-muted text-uppercase fw-bold">Wasted (Year)</small>
            <h2 className="text-dark fw-bold">{discardedCount * 12} kg</h2>
          </div>
        </div>
      </div>

      <div className="row">
        {/* LEFT: INVENTORY TABLE */}
        <div className="col-lg-7">
          <div className="card shadow-sm border-0 p-4 rounded-4 bg-white mb-4">
            <h4 className="fw-bold mb-4">Live Inventory 🍎</h4>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Item Name</th>
                    <th>Expiry Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td className="fw-bold">{item.item_name}</td>
                      <td>{new Date(item.expiry_date).toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-sm btn-success me-2" onClick={() => updateStatus(item.id, 'consumed')}>Eaten ✅</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => updateStatus(item.id, 'discarded')}>Discarded 🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT: RECIPE RESCUE */}
        <div className="col-lg-5">
          <div className="card shadow-sm border-0 p-4 rounded-4 bg-light h-100">
            <h4 className="fw-bold mb-3">Recipe Rescue 👨‍🍳</h4>
            <p className="text-muted small">Based on your current ingredients:</p>
            <button className="btn btn-primary w-100 mb-4 py-2 shadow-sm fw-bold" onClick={findRecipes} disabled={loading}>
              {loading ? "Chef is searching..." : "Generate Rescue Recipes"}
            </button>
            
            {recipes.length > 0 ? recipes.map((recipe) => (
              <div className="card mb-3 border-0 shadow-sm overflow-hidden" key={recipe.id}>
                <div className="row g-0">
                  <div className="col-4">
                    <img src={recipe.image} className="img-fluid h-100 w-100" alt={recipe.title} style={{objectFit: "cover"}} />
                  </div>
                  <div className="col-8">
                    <div className="card-body p-2">
                      <h6 className="card-title fw-bold mb-1" style={{fontSize: "0.9rem"}}>{recipe.title}</h6>
                      <span className="badge bg-success-subtle text-success border border-success-subtle">
                        Uses {recipe.usedIngredientCount} items
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )) : (
              <div className="text-center text-muted py-4">
                <p>No recipes found yet. Click the button above!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListItems;