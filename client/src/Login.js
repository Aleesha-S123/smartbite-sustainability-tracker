import React, { useState } from "react";

const Login = ({ setAuth }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // For your demo, any login will work!
    if (email && password) {
      setAuth(true);
    } else {
      alert("Please enter credentials");
    }
  };

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center" 
         style={{ background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)" }}>
      <div className="card shadow-lg border-0 p-4" style={{ width: "400px", borderRadius: "20px" }}>
        <div className="card-body text-center">
          <h2 className="fw-bold text-success mb-2">SmartBite</h2>
          <p className="text-muted mb-4">Save Food. Save the Planet.</p>
          
          <form onSubmit={handleLogin}>
            <div className="form-floating mb-3">
              <input type="email" className="form-control" id="emailInput" placeholder="name@example.com" 
                     onChange={e => setEmail(e.target.value)} required />
              <label htmlFor="emailInput">Email address</label>
            </div>
            <div className="form-floating mb-4">
              <input type="password" className="form-control" id="passInput" placeholder="Password" 
                     onChange={e => setPassword(e.target.value)} required />
              <label htmlFor="passInput">Password</label>
            </div>
            <button className="btn btn-success btn-lg w-100 rounded-pill shadow-sm" type="submit">
              Sign In
            </button>
          </form>
          
          <div className="mt-4 small">
            <span className="text-muted">Don't have an account? </span>
            <a href="#!" className="text-success fw-bold text-decoration-none">Sign Up</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;