import React, { useState, Fragment } from "react";
import "./App.css";

// Components
import InputItem from "./InputItem";
import ListItems from "./ListItems";
import Login from "./Login";

function App() {
  // State to track if the user is logged in
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Function to toggle authentication (Passed to Login and Logout)
  const setAuth = (boolean) => {
    setIsAuthenticated(boolean);
  };

  return (
    <Fragment>
      {!isAuthenticated ? (
        /* 1. SHOW THE LOGIN PAGE FIRST */
        <Login setAuth={setAuth} />
      ) : (
        /* 2. SHOW THE DASHBOARD ONCE LOGGED IN */
        <div className="bg-light min-vh-100">
          {/* NAVIGATION BAR */}
          <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm mb-5">
            <div className="container">
              <a className="navbar-brand fw-bold fs-3" href="/">
                SmartBite 🌿
              </a>
              <button 
                className="btn btn-light btn-sm fw-bold px-4 rounded-pill" 
                onClick={() => setAuth(false)}
              >
                Logout 🚪
              </button>
            </div>
          </nav>

          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                
                {/* WELCOME HEADER */}
                <div className="mb-4">
                  <h2 className="fw-bold text-dark">Welcome back, Eco-Hero!</h2>
                  <p className="text-muted">Manage your inventory and reduce global food waste.</p>
                </div>

                {/* INPUT SECTION - ADD NEW FOOD */}
                <div className="card shadow-sm border-0 p-4 mb-5 rounded-4 bg-white">
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-success-subtle p-2 rounded-3 me-3">
                      <span className="fs-4">➕</span>
                    </div>
                    <h5 className="fw-bold mb-0">Add New Ingredient</h5>
                  </div>
                  <InputItem />
                </div>

                {/* LIST & STATS SECTION (The code from ListItems.js) */}
                <ListItems />

              </div>
            </div>

            {/* FOOTER */}
            <footer className="text-center py-5 text-muted small">
              <p>© 2026 SmartBite Sustainability Project • Supporting SDG 2 & 12</p>
            </footer>
          </div>
        </div>
      )}
    </Fragment>
  );
}

export default App;