import React from 'react';
import ContactCard from './ContactCard';

const ContactList = ({ contacts, loading, onEdit, onDelete, onToggleFavorite }) => {
  if (loading) {
    return (
      <div className="loading" id="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!contacts || contacts.length === 0) {
    return (
      <div className="contact-grid contact-grid--empty">
        <div className="empty-state" id="empty-state">
          <div className="empty-state__icon">📋</div>
          <h3 className="empty-state__title">No contacts found</h3>
          <p className="empty-state__text">
            Add your first contact by clicking the "Add Contact" button above, or try adjusting your search filters.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-grid" id="contact-grid">
      {contacts.map((contact) => (
        <ContactCard
          key={contact._id}
          contact={contact}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default ContactList;
