import React from 'react';

const ContactCard = ({ contact, onEdit, onDelete, onToggleFavorite }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div className="contact-card" id={`contact-${contact._id}`}>
      <div className="contact-card__header">
        <div
          className="contact-card__avatar"
          style={{ backgroundColor: contact.avatarColor || '#6366f1' }}
        >
          {getInitials(contact.name)}
        </div>
        <div>
          <div className="contact-card__name">{contact.name}</div>
          {contact.company && (
            <div className="contact-card__company">{contact.company}</div>
          )}
        </div>
        <button
          className="contact-card__fav"
          onClick={() => onToggleFavorite(contact)}
          title={contact.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {contact.isFavorite ? '⭐' : '☆'}
        </button>
      </div>

      <div className="contact-card__details">
        <div className="contact-card__detail">
          <span className="contact-card__detail-icon">✉</span>
          <span>{contact.email}</span>
        </div>
        {contact.phone && (
          <div className="contact-card__detail">
            <span className="contact-card__detail-icon">📞</span>
            <span>{contact.phone}</span>
          </div>
        )}
        {contact.address && (
          <div className="contact-card__detail">
            <span className="contact-card__detail-icon">📍</span>
            <span>{contact.address}</span>
          </div>
        )}
      </div>

      {contact.tags && contact.tags.length > 0 && (
        <div className="contact-card__tags">
          {contact.tags.map((tag) => (
            <span key={tag} className={`tag tag--${tag}`}>
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="contact-card__actions">
        <button className="btn btn--ghost btn--sm" onClick={() => onEdit(contact)}>
          ✏️ Edit
        </button>
        <button className="btn btn--danger btn--sm" onClick={() => onDelete(contact)}>
          🗑 Delete
        </button>
      </div>
    </div>
  );
};

export default ContactCard;
