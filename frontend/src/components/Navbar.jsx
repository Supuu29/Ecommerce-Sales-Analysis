import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4 py-3">
      <span className="navbar-brand fw-bold">
        E-Commerce Analytics Dashboard
      </span>

      <span className="badge bg-success">
        Dashboard Active
      </span>
    </nav>
  );
}

export default Navbar;