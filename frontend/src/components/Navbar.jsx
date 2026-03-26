import React from 'react';

const Navbar = ({ onAddClick }) => {
  return (
    <nav className="navbar" id="navbar">
      <div className="navbar__brand">
        <div className="navbar__logo">CM</div>
        <div>
          <div className="navbar__title">ContactManager</div>
          <div className="navbar__subtitle">Organize your network</div>
        </div>
      </div>
      <div className="navbar__actions">
        <button className="btn btn--primary" id="add-contact-btn" onClick={onAddClick}>
          <span>＋</span> Add Contact
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
