
import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/" },
    { name: "Sales", path: "/sales" },
    { name: "Orders", path: "/orders" },
    { name: "Customers", path: "/customers" },
    { name: "Products", path: "/products" },
    { name: "Payments", path: "/payments" },
    { name: "Reviews", path: "/reviews" },
    { name: "Delivery", path: "/delivery" },
    { name: "ML Predictions", path: "/ml" }
  ];

  return (
    <div className="sidebar bg-white p-3">
      <h5 className="mb-4">Dashboard Menu</h5>

      <ul className="nav flex-column">
        {menuItems.map((item) => (
          <li className="nav-item mb-2" key={item.path}>
            <NavLink
              to={item.path}
              end
              className={({ isActive }) =>
                `nav-link ${
                  isActive
                    ? "active bg-primary text-white"
                    : "text-dark"
                }`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
