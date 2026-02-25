import React from 'react';
import './Sidebar.css';

function Sidebar({ menuItems, activeMenu, setActiveMenu }) {
  return (
    <div className="sidebar">
      <div className="sidebar-title">CIPHERS</div>
      <div className="menu-items">
        {menuItems.map((item) => (
          <button
            key={item}
            className={`menu-item ${activeMenu === item ? 'active' : ''}`}
            onClick={() => setActiveMenu(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
